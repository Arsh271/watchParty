import redisClient from "../config/redis.config.js";

const REGISTRATION_PREFIX = 'watchparty:pending-registraton:'
const OTP_TTL = 300

const getRegistrationKey = (email) => {
    return `${REGISTRATION_PREFIX}${email.toLowerCase()}`
}

export const storePendingRegistration = async (email, data) => {
    const key = getRegistrationKey(email)

    await redisClient
        .multi()
        .hset(key,{
            username: data.username,
            passwordHash: data.passwordHash,
            otpHash: data.otpHash,
            attempts: '0',
            lastOtpSentAt: Date.now().toString(),
            otpVerified: '0',
        })
        .expire(key, OTP_TTL)
        .exec()
}

export const getPendingRegistration = async (email) => {
    const key = getRegistrationKey(email)

    const registration = await redisClient.hgetall(key)

    if(Object.keys(registration).length === 0){
        return null
    }

    return registration

}

export const incrementOtpAttempts = async (email) => {

    const key = getRegistrationKey(email)

    const script = `
    if redis.call('EXISTS',KEYS[1]) == 0 then
        return -1
        end

        return redis.call('HINCRBY', KEYS[1], 'attempts',1)
    `

    return redisClient.eval(script,1,key)
}

export const updatePendingOtp = async (email, otpHash) => {
    const key = getRegistrationKey(email)

    const script = `
    if redis.call('EXISTS', KEYS[1]) == 0 then
        return 0
    end

    redis.call('HSET', KEYS[1],'otpHash', ARGV[1], 'attempts', '0', 'lastOtpSentAt', ARGV[2], 'otpVerified','0')


    redis.call('EXPIRE',KEYS[1], ARGV[3])

    return 1
    `

    return redisClient.eval(
        script, 1, key, otpHash, Date.now().toString(), OTP_TTL.toString()
    )
}

export const consumeVerifiedOtp = async (email, expectedOtpHash) => {
    const key = getRegistrationKey(email)

    const script = `
        if redis.call('EXISTS', KEYS[1]) == 0 then
            return 0
        end

        local currentHash = redis.call(
        'HGET', KEYS[1], 'otpHash'
        )

        if not currentHash then
            return 0
        end

        if currentHash ~= ARGV[1] then
            return 0
        end

        redis.call('HSET', KEYS[1], 'otpVerified', '1')
        redis.call('HDEL', KEYS[1], 'otpHash')

        return 1
    `

    return redisClient.eval(
        script,
        1,
        key,
        expectedOtpHash
    )
}

export const deletePendingRegistration = async (email) => {
    const key = getRegistrationKey(email)

    return redisClient.del(key)
} 