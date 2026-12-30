import React from 'react'
import { useEffect, useState } from 'react';
import { useRef } from 'react'

const VideoPlayer = ({videoUrl, isHost, playbackState, onPlaybackAction }) => {

    const videoRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false)
    const [currentTime, setCurrentTime] = useState(0)
    const [duration, setDuration] = useState(0)

    useEffect(() => {
        const video = videoRef.current

        if(!video) return;

        const handleTimeUpdate = () => {
            setCurrentTime(video.currentTime)
        }

        const handleLoadedMetaData = () => {
            setDuration(video.duration)
        }

        video.addEventListener("timeupdate",handleTimeUpdate)
        video.addEventListener("loadedmetadata",handleLoadedMetaData)

        return () => {
            video.removeEventListener("timeupdate", handleTimeUpdate);
            video.removeEventListener("loadedmetadata", handleLoadedMetaData);
        };
    },[])

    useEffect(() => {
        const video = videoRef.current;
        if (!video || !playbackState) return;

        if(Number.isFinite(playbackState.currentTime)){
            let elapsedSeconds = 0

            const timestamp = Number.isFinite(playbackState.sentAt)
                    ? playbackState.sentAt
                    : new Date(playbackState.updatedAt).getTime();

            if(!Number.isFinite(timestamp)) return;

            if(playbackState.isPlaying){
                elapsedSeconds =Math.max(0,(Date.now() - timestamp)/1000)
            }


            const CalculatedTime = playbackState.currentTime + elapsedSeconds

            const newTime = Number.isFinite(duration) && duration > 0 ? Math.min(CalculatedTime, duration) : CalculatedTime

            if(Math.abs(video.currentTime - newTime) > 0.5){
                video.currentTime = newTime
            }
            setCurrentTime(newTime)
        }
      

        if (playbackState.isPlaying && video.paused) {
            video.play()
            .then(() => {
                setIsPlaying(true);
            })
            .catch((err) => {
                console.log(err)
                toast.error("Unable to play video. Please try again.");
            });
        } else if (!playbackState.isPlaying && !video.paused) {
            video.pause();
            setIsPlaying(false);
        }

        

    },[playbackState,duration])

    const handlePlayPause = () => {
        const video = videoRef.current;

        if (!isHost || !video) return;

        if (video.paused) {
            video.play()
                .then(() => {
                    setIsPlaying(true);

                    onPlaybackAction({
                        action: "play",
                        currentTime: video.currentTime,
                        isPlaying: true
                    });
                })
                .catch((err) => {
                    console.error("Playback failed:", err);
                    toast.error("Unable to play video.");
                });

        } else {
            video.pause();
            setIsPlaying(false);

            onPlaybackAction({
                action: "pause",
                currentTime: video.currentTime,
                isPlaying: false
            });
        }
    };
    const handleSeek = (e) => {
        if(!isHost) return;

        const newTime = Number(e.target.value)

        if(!Number.isFinite(newTime))return

        const video = videoRef.current

        if(video){
            video.currentTime = newTime
            setCurrentTime(newTime)
        }

    }

    const commitSeek = (e) => {
        if (!isHost) return;

        const video = videoRef.current;
        if (!video) return;

        const finalTime = Number(e.currentTarget.value);

        if (!Number.isFinite(finalTime)) return;

        video.currentTime = finalTime;

        onPlaybackAction({
            action: "seek",
            currentTime: finalTime,
            isPlaying: !video.paused
        });
    };


    const formatTime = (time) => {
        if (!Number.isFinite(time)) return "00:00";

        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);

        return `${minutes}:${String(seconds).padStart(2, "0")}`;
    };

  return (

        <div className="w-full bg-black rounded-[14px] overflow-hidden flex flex-col lg:flex-1 lg:min-h-0">

            <video
                ref={videoRef}
                src={videoUrl}
                playsInline
                className="w-full aspect-video lg:aspect-auto lg:flex-1 lg:min-h-0 object-contain bg-black"
            />

            <div className="px-4 py-2.5 text-white flex flex-col gap-1.5 shrink-0">

                <input
                    type="range"
                    min="0"
                    max={duration || 0}
                    step="0.1"
                    value={Math.min(currentTime, duration || 0)}
                    onChange={handleSeek}
                    onPointerUp={commitSeek}
                    disabled={!isHost || !duration}
                    className="w-full"
                />

                <div className="flex justify-between items-center">

                    <span className="text-[13px] leading-[18px]">
                        {formatTime(currentTime)} / {formatTime(duration)}
                    </span>

                    <button
                        onClick={handlePlayPause}
                        disabled={!isHost || !duration}
                        className="px-3.5 py-1.5 text-[14px] font-medium bg-white text-black rounded-lg disabled:opacity-50"
                    >
                        {isPlaying ? "Pause" : "Play"}
                    </button>

                </div>
            </div>
        </div>
  )
}

export default VideoPlayer
