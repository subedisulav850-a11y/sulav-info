
            // Create floating particles
            function createParticles() {
                const particlesContainer = document.getElementById('particles');
                const particleCount = 20;
                
                for (let i = 0; i < particleCount; i++) {
                    const particle = document.createElement('div');
                    particle.className = 'particle';
                    
                    // Random properties
                    const size = Math.random() * 8 + 2;
                    const posX = Math.random() * 100;
                    const posY = Math.random() * 100;
                    const delay = Math.random() * 6;
                    const duration = Math.random() * 4 + 4;
                    
                    particle.style.width = `${size}px`;
                    particle.style.height = `${size}px`;
                    particle.style.left = `${posX}%`;
                    particle.style.top = `${posY}%`;
                    particle.style.animationDelay = `${delay}s`;
                    particle.style.animationDuration = `${duration}s`;
                    
                    particlesContainer.appendChild(particle);
                }
            }

            // Country flag mapping function
            function getCountryFlag(region) {
                if (!region) return {html: '', name: 'Unknown', emoji: ''};
                
                const flagMap = {
                    'IND': {code: 'in', name: 'India', emoji: '', badge: 'server-india'},
                    'BR': {code: 'br', name: 'Brazil', emoji: '', badge: 'server-brazil'},
                    'US': {code: 'us', name: 'United States', emoji: '', badge: 'server-usa'},
                    'NA': {code: 'ca', name: 'North America', emoji: '', badge: ''},
                    'SAC': {code: 'mx', name: 'South/Central America', emoji: '', badge: ''},
                    'BD': {code: 'bd', name: 'Bangladesh', emoji: '', badge: ''},
                    'PK': {code: 'pk', name: 'Pakistan', emoji: '', badge: ''},
                    'SG': {code: 'sg', name: 'Singapore', emoji: '', badge: ''},
                    'ME': {code: 'sa', name: 'Middle East', emoji: '', badge: ''},
                    'TH': {code: 'th', name: 'Thailand', emoji: '', badge: ''},
                    'EUROPE': {code: 'eu', name: 'Europe', emoji: '', badge: ''},
                    'EU': {code: 'eu', name: 'Europe', emoji: '', badge: ''},
                    'RU': {code: 'ru', name: 'Russia', emoji: '', badge: ''},
                    'ID': {code: 'id', name: 'Indonesia', emoji: '', badge: ''},
                    'VN': {code: 'vn', name: 'Vietnam', emoji: '', badge: ''},
                    'TW': {code: 'tw', name: 'Taiwan', emoji: '', badge: ''}
                };
                
                // Check for partial matches
                const regionUpper = region.toUpperCase();
                for (const [key, value] of Object.entries(flagMap)) {
                    if (regionUpper.includes(key)) {
                        return {
                            html: `<span class="flag-container" title="${value.name}">
                                    <span class="flag-emoji">${value.emoji}</span>
                                    <img src="https://flagcdn.com/w20/${value.code}.png" 
                                         srcset="https://flagcdn.com/w40/${value.code}.png 2x"
                                         alt="${value.name} Flag"
                                         class="country-flag">
                                   </span>`,
                            name: value.name,
                            emoji: value.emoji,
                            badge: value.badge
                        };
                    }
                }
                
                // Default for other regions
                return {
                    html: `<span class="flag-container">
                            <span class="flag-emoji"></span>
                           </span>`,
                    name: region,
                    emoji: '',
                    badge: ''
                };
            }

            // Server information function
            function getServerInfo(region) {
                const serverMap = {
                    'IND': {server: 'India Server', location: 'Mumbai', ping: 'Low'},
                    'BR': {server: 'Brazil Server', location: 'São Paulo', ping: 'Low'},
                    'US': {server: 'US Server', location: 'Virginia', ping: 'Medium'},
                    'NA': {server: 'North America', location: 'Multiple', ping: 'Medium'},
                    'SAC': {server: 'South America', location: 'Brazil/Chile', ping: 'Low'},
                    'BD': {server: 'Bangladesh Server', location: 'Dhaka', ping: 'Low'},
                    'PK': {server: 'Pakistan Server', location: 'Karachi', ping: 'Low'},
                    'SG': {server: 'Singapore Server', location: 'Singapore', ping: 'Very Low'},
                    'ME': {server: 'Middle East', location: 'Dubai', ping: 'Medium'},
                    'TH': {server: 'Thailand Server', location: 'Bangkok', ping: 'Low'},
                    'EU': {server: 'Europe Server', location: 'Frankfurt', ping: 'Medium'},
                    'RU': {server: 'Russia Server', location: 'Moscow', ping: 'Low'},
                    'ID': {server: 'Indonesia Server', location: 'Jakarta', ping: 'Low'},
                    'VN': {server: 'Vietnam Server', location: 'Hanoi', ping: 'Low'}
                };
                
                const regionUpper = region.toUpperCase();
                for (const [key, value] of Object.entries(serverMap)) {
                    if (regionUpper.includes(key)) {
                        return value;
                    }
                }
                
                return {server: 'Global Server', location: 'Auto', ping: 'Variable'};
            }

            // Theme switching
            document.querySelectorAll('.theme-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const theme = this.getAttribute('data-theme');
                    document.body.setAttribute('data-theme', theme);
                    localStorage.setItem('theme', theme);
                });
            });

            // Load saved theme
            const savedTheme = localStorage.getItem('theme') || 'dark';
            document.body.setAttribute('data-theme', savedTheme);

            // Background selector
            document.querySelectorAll('.bg-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    document.querySelectorAll('.bg-btn').forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                });
            });

            // Tab switching
            function switchTab(tabName) {
                // Update active tab buttons
                document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
                event.target.classList.add('active');
                
                // Update active content
                document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
                document.getElementById(tabName + 'Tab').classList.add('active');
                
                // Clear previous results
                if (tabName === 'fullInfo') {
                    document.getElementById('results').style.display = 'none';
                    document.getElementById('accountInfo').innerHTML = '';
                    document.getElementById('outfitDisplay').innerHTML = '';
                    document.getElementById('loading').style.display = 'none';
                } else {
                    document.getElementById('regionResults').style.display = 'none';
                    document.getElementById('regionInfo').innerHTML = '';
                    document.getElementById('regionLoading').style.display = 'none';
                }
            }

            // Create particles on load
            createParticles();

            // Helper functions
            function escapeHtml(text) {
                const div = document.createElement('div');
                div.textContent = text;
                return div.innerHTML;
            }

            function formatNumber(num) {
                try {
                    const n = parseInt(num);
                    if (isNaN(n)) return '0';
                    return n.toLocaleString();
                } catch {
                    return '0';
                }
            }

            function formatTimestamp(timestamp) {
                if (!timestamp) return 'Unknown';
                try {
                    const date = new Date(parseInt(timestamp) * 1000);
                    return date.toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                    });
                } catch {
                    return 'Invalid Date';
                }
            }

            function getDaysAgo(timestamp) {
                if (!timestamp) return 'Unknown';
                try {
                    const created = new Date(parseInt(timestamp) * 1000);
                    const now = new Date();
                    const diffTime = Math.abs(now - created);
                    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                    return `${diffDays} days ago`;
                } catch {
                    return 'Unknown';
                }
            }

            // Fixed CS Rank calculation
            function calculateCSRank(stars) {
                try {
                    stars = parseInt(stars) || 0;
                    
                    if (stars >= 187) return `Elite Master – ${stars - 87 + 1}★`;
                    else if (stars >= 137) return `Master – ${stars - 87 + 1}★`;
                    else if (stars >= 112) return `Elite Heroic – ${stars - 87 + 1}★`;
                    else if (stars >= 87) return `Heroic – ${stars - 87 + 1}★`;
                    else if (stars >= 82) return `Diamond V – ${stars - 82 + 1}★`;
                    else if (stars >= 77) return `Diamond IV – ${stars - 77 + 1}★`;
                    else if (stars >= 72) return `Diamond III – ${stars - 72 + 1}★`;
                    else if (stars >= 67) return `Diamond II – ${stars - 67 + 1}★`;
                    else if (stars >= 62) return `Diamond I – ${stars - 62 + 1}★`;
                    else if (stars >= 57) return `Platinum V – ${stars - 57 + 1}★`;
                    else if (stars >= 52) return `Platinum IV – ${stars - 52 + 1}★`;
                    else if (stars >= 47) return `Platinum III – ${stars - 47 + 1}★`;
                    else if (stars >= 42) return `Platinum II – ${stars - 42 + 1}★`;
                    else if (stars >= 37) return `Platinum I – ${stars - 37 + 1}★`;
                    else if (stars >= 33) return `Gold IV – ${stars - 33 + 1}★`;
                    else if (stars >= 29) return `Gold III – ${stars - 29 + 1}★`;
                    else if (stars >= 25) return `Gold II – ${stars - 25 + 1}★`;
                    else if (stars >= 21) return `Gold I – ${stars - 21 + 1}★`;
                    else if (stars >= 17) return `Silver III – ${stars - 17 + 1}★`;
                    else if (stars >= 13) return `Silver II – ${stars - 13 + 1}★`;
                    else if (stars >= 9) return `Silver I – ${stars - 9 + 1}★`;
                    else if (stars >= 6) return `Bronze III – ${stars - 6 + 1}★`;
                    else if (stars >= 3) return `Bronze II – ${stars - 3 + 1}★`;
                    else if (stars >= 0) return `Bronze I – ${stars + 1}★`;
                    else return "Unranked";
                } catch {
                    return "Unknown";
                }
            }

            function calculateBRRank(points) {
                try {
                    points = parseInt(points) || 0;
                    if (points >= 10000) return "Elite Master V";
                    else if (points >= 9000) return "Elite Master IV";
                    else if (points >= 8000) return "Elite Master III";
                    else if (points >= 7100) return "Master II";
                    else if (points >= 6300) return "Master I";
                    else if (points >= 5500) return "Elite Heroic V";
                    else if (points >= 4900) return "Elite Heroic IV";
                    else if (points >= 4300) return "Elite Heroic III";
                    else if (points >= 3800) return "Heroic II";
                    else if (points >= 3500) return "Heroic I";
                    else if (points >= 2750) return "Diamond";
                    else if (points >= 2000) return "Platinum";
                    else if (points >= 1600) return "Gold";
                    else if (points >= 1300) return "Silver";
                    else if (points >= 1000) return "Bronze";
                    else return "Unranked";
                } catch {
                    return "Unknown";
                }
            }

            // Progress bar animation
            function animateProgressBar() {
                const progressFill = document.getElementById('progressFill');
                let width = 0;
                const interval = setInterval(() => {
                    if (width >= 90) {
                        clearInterval(interval);
                    } else {
                        width += Math.random() * 10;
                        progressFill.style.width = Math.min(width, 90) + '%';
                    }
                }, 300);
                return interval;
            }

            // Full Info Form Handler - USING SINGLE API CALL
            document.getElementById('searchForm').addEventListener('submit', async function(e) {
                e.preventDefault();
                const uid = document.getElementById('uid').value.trim();
                if (!uid) return;

                const loading = document.getElementById('loading');
                const progressFill = document.getElementById('progressFill');
                const results = document.getElementById('results');
                const accountInfo = document.getElementById('accountInfo');
                const outfitDisplay = document.getElementById('outfitDisplay');
                const bgBtn = document.querySelector('.bg-btn.active');
                const bgId = bgBtn ? bgBtn.getAttribute('data-bg') : '1';

                loading.style.display = 'block';
                progressFill.style.width = '0%';
                results.style.display = 'none';
                accountInfo.innerHTML = '';
                outfitDisplay.innerHTML = '';

                const progressInterval = animateProgressBar();

                try {
                    // SINGLE API CALL FOR BOTH INFO AND OUTFIT
                    const response = await fetch(`/complete-info?uid=${uid}&bg=${bgId}`);
                    const data = await response.json();
                    
                    clearInterval(progressInterval);
                    progressFill.style.width = '100%';
                    
                    setTimeout(() => {
                        loading.style.display = 'none';
                        results.style.display = 'block';
                    }, 500);

                    if (data.status === 'success') {
                        const basicInfo = data.data.basicInfo || {};
                        const profileInfo = data.data.profileInfo || {};
                        const socialInfo = data.data.socialInfo || {};
                        const clanInfo = data.data.clanBasicInfo || {};
                        const petInfo = data.data.petInfo || {};
                        const creditInfo = data.data.creditScoreInfo || {};
                        const captainInfo = data.data.captainBasicInfo || {};
                        
                        // Calculate ranks
                        const brRank = calculateBRRank(basicInfo.rankingPoints);
                        const csRank = calculateCSRank(basicInfo.csRankingPoints);
                        const captainBRRank = calculateBRRank(captainInfo.rankingPoints);
                        const captainCSRank = calculateCSRank(captainInfo.csRankingPoints);

                        // Get flag and server info
                        const flagInfo = getCountryFlag(basicInfo.region);
                        const serverInfo = getServerInfo(basicInfo.region);

                        // Display account info
                        accountInfo.innerHTML = `
                            <div class="success-message">
                                ✅ PLAYER FOUND! Fetching detailed information...
                            </div>
                            
                            <div class="info-section">
                                <div class="section-title">👤 Player Information</div>
                                <div class="info-grid">
                                    <div class="info-item">
                                        <div class="info-label">Player Name</div>
                                        <div class="info-value scrollable-value">${escapeHtml(basicInfo.nickname || 'N/A')}</div>
                                    </div>
                                    <div class="info-item">
                                        <div class="info-label">UID</div>
                                        <div class="info-value">${basicInfo.accountId || uid}</div>
                                    </div>
                                    <div class="info-item">
                                        <div class="info-label">Region</div>
                                        <div class="info-value" style="display: flex; align-items: center; gap: 10px;">
                                            <span>${basicInfo.region || 'N/A'}</span>
                                            ${flagInfo.html}
                                        </div>
                                        
                                    </div>
                                    <div class="info-item">
                                        <div class="info-label">Level</div>
                                        <div class="info-value">${basicInfo.level || '0'}</div>
                                    </div>
                                    
                                </div>
                            </div>

                            <div class="time-info">
                                <div class="section-title">⏰ Account Timeline</div>
                                <div class="info-grid">
                                    <div class="info-item">
                                        <div class="info-label">Account Created</div>
                                        <div class="info-value scrollable-value">${formatTimestamp(basicInfo.createAt)}</div>
                                        <div class="info-label">${getDaysAgo(basicInfo.createAt)}</div>
                                    </div>
                                    <div class="info-item">
                                        <div class="info-label">Last Login</div>
                                        <div class="info-value scrollable-value">${formatTimestamp(basicInfo.lastLoginAt)}</div>
                                        <div class="info-label">Recently</div>
                                    </div>
                                </div>
                            </div>

                            <div class="info-section">
                                <div class="section-title">🎯 Rank Information</div>
                                <div class="info-grid">
                                    <div class="info-item">
                                        <div class="info-label">BR Rank</div>
                                        <div class="info-value scrollable-value">${brRank}</div>
                                        <div class="info-label">Points: ${formatNumber(basicInfo.rankingPoints || 0)}</div>
                                        
                                    </div>
                                    <div class="info-item">
                                        <div class="info-label">CS Rank</div>
                                        <div class="info-value scrollable-value">${csRank}</div>
                                        <div class="info-label">Total Stars: ${basicInfo.csRankingPoints || 0}</div>
                                        
                                    </div>
                                </div>
                            </div>

                            ${clanInfo.clanName ? `
                            <div class="info-section">
                                <div class="section-title">🏰 Guild Information</div>
                                <div class="info-grid">
                                    <div class="info-item">
                                        <div class="info-label">Guild Name</div>
                                        <div class="info-value scrollable-value">${escapeHtml(clanInfo.clanName)}</div>
                                    </div>
                                    <div class="info-item">
                                        <div class="info-label">Guild ID</div>
                                        <div class="info-value">${clanInfo.clanId || 'N/A'}</div>
                                        
                                    </div>
                                    <div class="info-item">
                                        <div class="info-label">Guild Level</div>
                                        <div class="info-value">${clanInfo.clanLevel || '0'}</div>
                                    </div>
                                    <div class="info-item">
                                        <div class="info-label">Members</div>
                                        <div class="info-value">${clanInfo.memberNum || '0'}/${clanInfo.capacity || '0'}</div>
                                    </div>
                                </div>
                            </div>
                            ` : ''}

                            ${captainInfo.nickname ? `
                            <div class="guild-leader">
                                <div class="section-title">👑 Guild Leader</div>
                                <div class="info-grid">
                                    <div class="info-item">
                                        <div class="info-label">Leader Name</div>
                                        <div class="info-value scrollable-value">${escapeHtml(captainInfo.nickname)}</div>
                                    </div>
                                    <div class="info-item">
                                        <div class="info-label">Leader UID</div>
                                        <div class="info-value">${captainInfo.accountId}</div>
                                    </div>
                                    <div class="info-item">
                                        <div class="info-label">Leader Level</div>
                                        <div class="info-value">${captainInfo.level || '0'}</div>
                                    </div>
                                    <div class="info-item">
                                        <div class="info-label">Leader BR Rank</div>
                                        <div class="info-value scrollable-value">${captainBRRank}</div>
                                    </div>
                                    <div class="info-item">
                                        <div class="info-label">Leader CS Rank</div>
                                        <div class="info-value scrollable-value">${captainCSRank}</div>
                                    </div>
                                </div>
                            </div>
                            ` : ''}

                            <div class="info-section">
                                <div class="section-title">📊 Statistics</div>
                                <div class="stats-grid">
                                    <div class="stat-card">
                                        <div class="stat-label">Likes</div>
                                        <div class="stat-value">${formatNumber(basicInfo.liked || 0)}</div>
                                    </div>
                                    <div class="stat-card">
                                        <div class="stat-label">Experience</div>
                                        <div class="stat-value">${formatNumber(basicInfo.exp || 0)}</div>
                                    </div>
                                    <div class="stat-card">
                                        <div class="stat-label">Honor Score</div>
                                        <div class="stat-value">${creditInfo.creditScore || '100'}</div>
                                    </div>
                                    <div class="stat-card">
                                        <div class="stat-label">Pet Level</div>
                                        <div class="stat-value">${petInfo.level || '0'}</div>
                                    </div>
                                </div>
                            </div>

                            ${socialInfo.signature ? `
                            <div class="signature-box scrollable-value">
                                "💬 ${escapeHtml(socialInfo.signature)}"
                            </div>
                            ` : ''}
                        `;

                        // Display outfit image if available
                        if (data.outfit_image) {
                            outfitDisplay.innerHTML = `
                                <div class="outfit-container">
                                    <div class="section-title">👕 Character Outfit</div>
                                    <img src="data:image/png;base64,${data.outfit_image}" 
                                         alt="Character Outfit" 
                                         class="outfit-image">
                                    <p style="color: var(--text-muted); margin-top: 20px; font-size: 1.1rem;">
                                        🎨 Character outfit generated successfully!
                                    </p>
                                </div>
                            `;
                        } else {
                            outfitDisplay.innerHTML = `
                                <div class="outfit-container">
                                    <div class="section-title">👕 Character Outfit</div>
                                    <div class="error-message">
                                        ❌ Outfit not available for this player
                                    </div>
                                    <p style="color: var(--text-muted); margin-top: 20px; font-size: 1.1rem;">
                                        The player might have hidden their outfit information or no outfit is equipped.
                                    </p>
                                </div>
                            `;
                        }
                        
                    } else {
                        accountInfo.innerHTML = `
                            <div class="error-message">
                                ❌ Error: ${data.message || 'Failed to fetch account information'}
                            </div>
                        `;
                    }
                } catch (error) {
                    clearInterval(progressInterval);
                    loading.style.display = 'none';
                    accountInfo.innerHTML = `
                        <div class="error-message">
                            🌐 Network Error: ${error.message}
                        </div>
                    `;
                }
            });

            // Region Check Form Handler
            document.getElementById('regionForm').addEventListener('submit', async function(e) {
                e.preventDefault();
                const uid = document.getElementById('regionUid').value.trim();
                if (!uid) return;

                const loading = document.getElementById('regionLoading');
                const results = document.getElementById('regionResults');
                const regionInfo = document.getElementById('regionInfo');

                loading.style.display = 'block';
                results.style.display = 'none';
                regionInfo.innerHTML = '';

                try {
                    const response = await fetch(`/region?uid=${uid}&key=DANGERxINFO`);
                    const data = await response.json();
                    
                    loading.style.display = 'none';
                    results.style.display = 'block';

                    if (data.uid) {
                        const flagInfo = getCountryFlag(data.region);
                        const serverInfo = getServerInfo(data.region);
                        
                        regionInfo.innerHTML = `
                            <div class="success-message">
                                ✅ REGION FOUND! Player information retrieved.
                            </div>
                            
                            <div class="info-section">
                                <div class="section-title">🌍 Region Information</div>
                                <div class="info-grid">
                                    <div class="info-item">
                                        <div class="info-label">Player UID</div>
                                        <div class="info-value">${data.uid}</div>
                                    </div>
                                    <div class="info-item">
                                        <div class="info-label">Player Name</div>
                                        <div class="info-value scrollable-value">${escapeHtml(data.nickname)}</div>
                                    </div>
                                    <div class="info-item">
                                        <div class="info-label">Region</div>
                                        <div class="info-value" style="display: flex; align-items: center; gap: 10px;">
                                            <span>${data.region}</span>
                                            ${flagInfo.html}
                                        </div>
                                        
                                    </div>
                                </div>
                            </div>

                            
                        `;
                    } else {
                        regionInfo.innerHTML = `
                            <div class="error-message">
                                ❌ Error: ${data.error || 'Failed to fetch region information'}
                            </div>
                        `;
                    }
                } catch (error) {
                    loading.style.display = 'none';
                    regionInfo.innerHTML = `
                        <div class="error-message">
                            🌐 Network Error: ${error.message}
                        </div>
                    `;
                }
            });

            // Enter key shortcuts
            document.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    const activeTab = document.querySelector('.tab-content.active');
                    if (activeTab.id === 'fullInfoTab') {
                        document.getElementById('searchForm').dispatchEvent(new Event('submit'));
                    } else {
                        document.getElementById('regionForm').dispatchEvent(new Event('submit'));
                    }
                }
            });
        