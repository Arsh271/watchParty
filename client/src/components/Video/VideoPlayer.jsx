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

        if (Number.isFinite(playbackState.currentTime)) {
            video.currentTime = playbackState.currentTime;
            setCurrentTime(playbackState.currentTime);
        }

        if (playbackState.isPlaying) {
            video.play().catch(() => {});
            setIsPlaying(true);
        } else if (!playbackState.isPlaying) {
            video.pause();
            setIsPlaying(false);
        }
    },[playbackState])

    const handlePlayPause = () => {
        if(!isHost) return;

        onPlaybackAction({
            action: isPlaying ? "pause" : "play",
            currentTime: videoRef.current.currentTime,
            sentAt: Date.now(),
            isPlaying: !isPlaying
        })

        if(!isPlaying){
            videoRef.current.play()
        }
        if(isPlaying){
            videoRef.current.pause()
        }

        setIsPlaying(!isPlaying)
        
    }

    const handleSeek = (e) => {
        if(!isHost) return;

        const newTime = Number(e.target.value)

        if(!Number.isFinite(newTime))return

        const video = videoRef.current

        if(video){
            video.currentTime = newTime
            setCurrentTime(newTime)
        }

        onPlaybackAction({
            action: "seek",
            currentTime: newTime,
            sentAt: Date.now(),
            isPlaying
        })
        
    }


    const formatTime = (time) => {
        if (!Number.isFinite(time)) return "00:00";

        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);

        return `${minutes}:${String(seconds).padStart(2, "0")}`;
    };

  return (

        <div className="w-full bg-black rounded-xl overflow-hidden">

            <video
                ref={videoRef}
                src={videoUrl}
                playsInline
                className="w-full aspect-video"
            />

            <div className="p-4 text-white">

                <input
                    type="range"
                    min="0"
                    max={duration || 0}
                    step="0.1"
                    value={Math.min(currentTime, duration || 0)}
                    onChange={handleSeek}
                    disabled={!isHost || !duration}
                    className="w-full"
                />

                <div className="flex justify-between items-center">

                    <span>
                        {formatTime(currentTime)} / {formatTime(duration)}
                    </span>

                    <button
                        onClick={handlePlayPause}
                        disabled={!isHost}
                        className="px-4 py-2 bg-white text-black rounded-lg disabled:opacity-50"
                    >
                        {isPlaying ? "Pause" : "Play"}
                    </button>

                </div>
            </div>
        </div>
  )
}

export default VideoPlayer
