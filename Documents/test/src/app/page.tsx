"use client";

import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    // Sample video data
    const videos = [
        {
            title: "Epic Mountain Biking Adventure",
            duration: "12:45",
            views: "2.3M views",
            uploaded: "3 days ago",
            thumbnail: "mountain-biking"
        },
        {
            title: "Ultimate Cooking Fails Compilation",
            duration: "08:22",
            views: "1.8M views",
            uploaded: "5 days ago",
            thumbnail: "cooking-fails"
        },
        {
            title: "Relaxing Lo-fi Beats to Study/Relax to",
            duration: "2:34:56",
            views: "4.2M views",
            uploaded: "1 week ago",
            thumbnail: "lofi-beats"
        },
        {
            title: "Beginner's Guide to React in 2024",
            duration: "45:12",
            views: "892K views",
            uploaded: "2 days ago",
            thumbnail: "react-guide"
        },
        {
            title: "Exploring the Forests of the Pacific Northwest",
            duration: "23:45",
            views: "1.2M views",
            uploaded: "4 days ago",
            thumbnail: "forest-exploration"
        },
        {
            title: "How to Build a Custom Mechanical Keyboard",
            duration: "18:30",
            views: "567K views",
            uploaded: "1 week ago",
            thumbnail: "mechanical-keyboard"
        },
        {
            title: "Amazing Street Food in Tokyo, Japan",
            duration: "16:28",
            views: "3.1M views",
            uploaded: "6 days ago",
            thumbnail: "tokyo-street-food"
        },
        {
            title: "My Gaming PC Setup Tour 2024",
            duration: "11:34",
            views: "2.7M views",
            uploaded: "3 days ago",
            thumbnail: "gaming-setup"
        }
    ];

    const shorts = [
        {
            title: "DIY Home Renovation Tip #1",
            views: "1.2M views",
            thumbnail: "diy-home"
        },
        {
            title: "Learning in Switzerland",
            views: "856K views",
            thumbnail: "switzerland"
        },
        {
            title: "The History of Ancient Rome",
            views: "2.3M views",
            thumbnail: "ancient-rome"
        },
        {
            title: "Top 10 Video Games of Last Decade",
            views: "1.8M views",
            thumbnail: "top-games"
        },
        {
            title: "Urban Explorations: Abandoned Places",
            views: "934K views",
            thumbnail: "abandoned-places"
        },
        {
            title: "A Day in the Life of a Software Engineer",
            views: "1.5M views",
            thumbnail: "software-engineer"
        },
        {
            title: "Cinematic Drone Footage of Iceland",
            views: "2.1M views",
            thumbnail: "iceland-drone"
        },
        {
            title: "Trying Viral TikTok Food Hacks",
            views: "3.2M views",
            thumbnail: "food-hacks"
        }
    ];

    // Generate gradient backgrounds for thumbnails
    const gradients = [
        'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(45deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(45deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(45deg, #43e97b 0%, #38f9d7 100%)',
        'linear-gradient(45deg, #fa709a 0%, #fee140 100%)',
        'linear-gradient(45deg, #a8edea 0%, #fed6e3 100%)',
        'linear-gradient(45deg, #ff9a9e 0%, #fecfef 100%)',
        'linear-gradient(45deg, #ffecd2 0%, #fcb69f 100%)'
    ];

    function createVideoCard(video: any, index: number) {
        return `
            <div class="video-card" onclick="playVideo('${video.title}')">
                <div class="video-thumbnail">
                    <div class="thumbnail-image" style="background: ${gradients[index % gradients.length]}; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">
                        ${video.thumbnail.split('-').map((word: string) => word.charAt(0).toUpperCase()).join('')}
                    </div>
                    <div class="video-duration">${video.duration}</div>
                </div>
                <div class="video-info">
                    <div class="video-title">${video.title}</div>
                    <div class="video-meta">${video.views} • ${video.uploaded}</div>
                </div>
            </div>
        `;
    }

    function createShortsCard(short: any, index: number) {
        return `
            <div class="shorts-card" onclick="playShort('${short.title}')">
                <div class="shorts-thumbnail" style="background: ${gradients[index % gradients.length]}; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">
                    ${short.thumbnail.split('-').map((word: string) => word.charAt(0).toUpperCase()).join('')}
                </div>
                <div class="shorts-info">
                    <div class="shorts-title">${short.title}</div>
                    <div class="shorts-meta">${short.views}</div>
                </div>
            </div>
        `;
    }

    function populateContent() {
        const videoGrid = document.getElementById('videoGrid');
        const shortsGrid = document.getElementById('shortsGrid');

        if (videoGrid) {
            videoGrid.innerHTML = videos.map((video, index) => createVideoCard(video, index)).join('');
        }
        if (shortsGrid) {
            shortsGrid.innerHTML = shorts.map((short, index) => createShortsCard(short, index)).join('');
        }
    }

    (window as any).setActiveTab = (tabName: string) => {
        // Remove active class from all tabs
        document.querySelectorAll('.tab-nav button').forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked tab
        // event.target.classList.add('active'); // 'event' is not defined in this scope
        // A more React-friendly way would be to manage active state with useState
        console.log('Active tab:', tabName);
    };

    (window as any).playVideo = (title: string) => {
        alert(`Playing video: ${title}`);
    };

    (window as any).playShort = (title: string) => {
        alert(`Playing short: ${title}`);
    };

    // Initialize content
    populateContent();

    // Search functionality
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e: Event) {
            const keyboardEvent = e as KeyboardEvent;
            if (keyboardEvent.key === 'Enter') {
                const query = (keyboardEvent.target as HTMLInputElement).value;
                if (query) {
                    alert(`Searching for: ${query}`);
                }
            }
        });
    }

    const searchButton = document.querySelector('.search-button');
    if (searchButton) {
        searchButton.addEventListener('click', function() {
            const query = (document.querySelector('.search-input') as HTMLInputElement).value;
            if (query) {
                alert(`Searching for: ${query}`);
            }
        });
    }
  }, []);

  return (
    <>
      <header className="header">
        <div className="logo">VideoHub</div>
        <nav>
          <ul className="nav-links">
            <li><a href="#">Videos</a></li>
            <li><a href="#">Live</a></li>
            <li><a href="#">Categories</a></li>
            <li><a href="#">Creators</a></li>
            <li><a href="#">Channels</a></li>
            <li><a href="#">Playlists</a></li>
          </ul>
        </nav>
        <div className="search-container">
          <input type="text" placeholder="Search..." className="search-input" />
          <button className="search-button">🔍</button>
        </div>
        <div className="auth-buttons">
          <button className="btn btn-login">Login</button>
          <button className="btn btn-signup">Sign up for free</button>
        </div>
      </header>

      {/* Promotion Banner */}
      <div className="promo-banner">
        🎬 READY TO LEARN 📚 Don't Miss the Course Sale! GET 30% OFF!
      </div>

      {/* Main Container */}
      <div className="main-container">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-section">
            <div className="sidebar-title">Share</div>
          </div>

          <div className="sidebar-section">
            <div className="sidebar-title">Filter by Orientation</div>
            <ul className="filter-list">
              <li className="active">All</li>
              <li>Landscape</li>
              <li>Portrait</li>
            </ul>
          </div>

          <div className="sidebar-section">
            <div className="sidebar-title">Action</div>
            <ul className="filter-list">
              <li>Comedy</li>
              <li>Documentary</li>
            </ul>
          </div>

          <div className="sidebar-section">
            <div className="sidebar-title">Minimum Quality</div>
            <select className="dropdown">
              <option>720p+</option>
              <option>1080p+</option>
              <option>4K+</option>
            </select>
          </div>

          <div className="sidebar-section">
            <div className="sidebar-title">Sort by</div>
            <select className="dropdown">
              <option>Relevance</option>
              <option>Most Recent</option>
              <option>Most Viewed</option>
            </select>
          </div>

          <div className="sidebar-section">
            <div className="sidebar-title">Filter by Categories</div>
            <select className="dropdown">
              <option>Choose category</option>
              <option>Gaming</option>
              <option>Music</option>
              <option>Sports</option>
            </select>
          </div>

          <div className="sidebar-section">
            <div className="sidebar-title">Duration (min)</div>
            <select className="dropdown">
              <option>Any</option>
              <option>Under 5 min</option>
              <option>5-20 min</option>
              <option>20+ min</option>
            </select>
          </div>

          <div className="sidebar-section">
            <div className="sidebar-title">Date</div>
            <select className="dropdown">
              <option>All time</option>
              <option>Today</option>
              <option>This week</option>
              <option>This month</option>
            </select>
          </div>

          <div className="sidebar-section">
            <div className="sidebar-title">Tags</div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '10px' }}>
              <span style={{ background: '#333', padding: '4px 8px', borderRadius: '15px', fontSize: '12px' }}>Gaming</span>
              <span style={{ background: '#333', padding: '4px 8px', borderRadius: '15px', fontSize: '12px' }}>Music</span>
              <span style={{ background: '#333', padding: '4px 8px', borderRadius: '15px', fontSize: '12px' }}>Vlogs</span>
              <span style={{ background: '#333', padding: '4px 8px', borderRadius: '15px', fontSize: '12px' }}>Sports</span>
              <span style={{ background: '#333', padding: '4px 8px', borderRadius: '15px', fontSize: '12px' }}>Travel</span>
            </div>
          </div>
        </aside>

        {/* Content */}
        <main className="content">
          {/* Tab Navigation */}
          <div className="tab-nav">
            <button className="active" onClick={() => (window as any).setActiveTab('all')}>All Videos</button>
            <button onClick={() => (window as any).setActiveTab('trending')}>Trending</button>
            <button onClick={() => (window as any).setActiveTab('new')}>New</button>
            <button onClick={() => (window as any).setActiveTab('photos')}>Photos</button>
          </div>

          {/* Video Grid */}
          <div className="video-grid" id="videoGrid">
            {/* Videos will be populated by JavaScript */}
          </div>

          {/* Shorts Section */}
          <div className="shorts-section">
            <h2 className="section-title">
              <span className="shorts-icon">📱</span>
              Shorts
            </h2>
            <div className="shorts-grid" id="shortsGrid">
              {/* Shorts will be populated by JavaScript */}
            </div>
          </div>
        </main>
      </div>
    </>
  );
}