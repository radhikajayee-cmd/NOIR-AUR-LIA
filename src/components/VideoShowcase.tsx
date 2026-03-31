const VideoShowcase = () => (
  <section className="relative w-full h-screen overflow-hidden">
    <video
      src="/videos/showcase-video.mp4"
      autoPlay
      muted
      loop
      playsInline
      className="w-full h-full object-cover"
    />
  </section>
);

export default VideoShowcase;
