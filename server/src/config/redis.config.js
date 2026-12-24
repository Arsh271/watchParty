import Redis from 'ioredis'
import config from './config.js'
import { error } from 'node:console'

const redisClient = new Redis(config.REDIS_URL,{
    maxRetriesPerRequest: 3
})

redisClient.on('connect', () => {
    console.log('Redis connected.')
})

redisClient.on('error', (err) => {
    console.log('Redis error: ',err.message)
})

export default redisClient