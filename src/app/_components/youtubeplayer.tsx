import Image from "next/image";
import { useState } from "react";

const YouTubeVideoSwitcher = () => {
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Extract video IDs from the URLs
  const videos = [
      {
        id: "pKy7cNtaJ0c",
        title: "Paul",
        url: "https://www.youtube.com/shorts/pKy7cNtaJ0c?feature=share",
        imagUrl: "/image/paul.png"
      },
    {
      id: "tF60HQo3vhU",
      title: "Amanda",
      url: "https://www.youtube.com/shorts/tF60HQo3vhU?feature=share",
      imagUrl: "/image/amanda.png"
    },
    {
      id: "Mhkf_1o4v7s",
      title: "Tiara",
      url: "https://www.youtube.com/shorts/Mhkf_1o4v7s?feature=share",
      imagUrl: "/image/tiara.png"
    },
  ];

  const currentVideo = videos[activeVideoIndex];
  const embedUrl = `https://www.youtube.com/embed/${currentVideo.id}?autoplay=1`;

  const handleVideoChange = (index: number) => {
    setActiveVideoIndex(index);
    setIsPlaying(false); // Reset playing state when switching videos
  };

  const handlePlayVideo = () => {
    setIsPlaying(true);
  };

  return (
    <div className="flex flex-col items-center space-y-6 p-6 bg-gray-50 min-h-screen">
      {/* Video Player */}
      <div className="w-[360px] h-[640px] rounded-xl overflow-hidden shadow-lg bg-black">
        {isPlaying ? (
          <iframe
            className="w-full h-full"
            src={embedUrl}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div
            className="w-full h-full bg-black relative cursor-pointer"
            onClick={handlePlayVideo}
          >
            <Image
              src={videos[activeVideoIndex].imagUrl}
              alt="Video thumbnail"
              height={600}
              width={300}
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>

      {/* Video Selection Buttons */}
      <div className="flex justify-between space-x-4">
        {videos.map((video, index) => (
          <button
            key={video.id}
            onClick={() => handleVideoChange(index)}
            className={`px-7 py-2 rounded-full border-3 font-medium transition-all cursor-pointer duration-200 ${
              activeVideoIndex === index
                ? "text-emerald-700 border-emerald-700 shadow-lg transform scale-105"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:border-emerald-600"
            }`}
          >
            {video.title}
          </button>
        ))}
      </div>
    </div>
  );
};

export default YouTubeVideoSwitcher;
