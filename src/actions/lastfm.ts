"use server";

export async function getRecentTrack() {
  const username = process.env.LASTFM_USERNAME;
  const apiKey = process.env.LASTFM_API_KEY;
  
  const recentUrl = `https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${username}&api_key=${apiKey}&format=json&limit=1`;

  try {
    const response = await fetch(recentUrl, { next: { revalidate: 30 } });
    const data = await response.json();
    
    if (!response.ok) throw new Error('Failed to fetch recent tracks');
    
    const track = data.recenttracks.track[0];
    const isPlaying = track['@attr']?.nowplaying === 'true';
    const artist = track.artist['#text'];
    const title = track.name;
    
    let coverUrl = track.image[3]['#text'];
    let duration = 0;

    try {
      const infoUrl = `https://ws.audioscrobbler.com/2.0/?method=track.getInfo&api_key=${apiKey}&artist=${encodeURIComponent(artist)}&track=${encodeURIComponent(title)}&format=json`;
      const infoResponse = await fetch(infoUrl, { next: { revalidate: 86400 } }); 
      const infoData = await infoResponse.json();
      
      if (infoData.track?.duration) {
        duration = Math.round(parseInt(infoData.track.duration) / 1000);
      }
    } catch (e) {
      console.error("Last.fm duration fetch failed", e);
    }

    const isDefaultLastFmImage = !coverUrl || coverUrl === "" || coverUrl.includes('2a96cbd8b46e442fc41c2b86b821562f');

    if (isDefaultLastFmImage || duration === 0) {
      try {
        const cleanTitle = title.replace(/\([^)]*\)/g, '').trim(); 
        const itunesUrl = `https://itunes.apple.com/search?term=${encodeURIComponent(artist + ' ' + cleanTitle)}&limit=1&entity=song`;
        
        const itunesResponse = await fetch(itunesUrl, { next: { revalidate: 86400 } });
        const itunesData = await itunesResponse.json();

        if (itunesData.results && itunesData.results.length > 0) {
          const appleTrack = itunesData.results[0];
          
          if (isDefaultLastFmImage) {
            coverUrl = appleTrack.artworkUrl100.replace('100x100bb', '512x512bb');
          }
          if (duration === 0 && appleTrack.trackTimeMillis) {
            duration = Math.round(appleTrack.trackTimeMillis / 1000);
          }
        } else {
          if (isDefaultLastFmImage) coverUrl = "";
        }
      } catch (err) {
        console.error("iTunes fallback failed:", err);
        if (isDefaultLastFmImage) coverUrl = ""; 
      }
    }

    return {
      title,
      artist,
      coverUrl, 
      isPlaying,
      duration,
    };
  } catch (error) {
    console.error("Last.fm Error:", error);
    return null;
  }
}