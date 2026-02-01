// ============================================
// CareFlow HMS - Main Application
// ============================================

class CareFlowHMS {
    constructor() {
        this.currentUser = null;
        this.currentRole = null;
        this.users = {};
        this.hospitals = [];
        this.beds = [];
        this.patients = [];
        this.appointments = [];
        this.activities = [];

        this.init();
    }

    init() {
        this.loadUsers();
        this.loadTheme();
        
        const savedUser = localStorage.getItem('careflow_user');
        const savedRole = localStorage.getItem('careflow_role');

        if (savedUser && savedRole) {
            this.currentUser = savedUser;
            this.currentRole = savedRole;
            this.loadMockData();
            this.setupEventListeners();
            this.showDashboard();
        } else {
            this.showLoginPage();
            this.setupEventListeners();
        }
    }

    setupEventListeners() {
        // Login
        const loginForm = document.getElementById('loginForm');
        if (loginForm) loginForm.addEventListener('submit', (e) => this.handleLogin(e));

        // Logout
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) logoutBtn.addEventListener('click', () => this.handleLogout());

        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => this.handleNavigation(e));
        });

        // Add buttons
        document.getElementById('addHospitalBtn')?.addEventListener('click', () => this.openModal('hospitalModal'));
        document.getElementById('addBedBtn')?.addEventListener('click', () => this.openModal('bedModal'));
        document.getElementById('addPatientBtn')?.addEventListener('click', () => this.openModal('patientModal'));
        document.getElementById('addAppointmentBtn')?.addEventListener('click', () => this.openModal('appointmentModal'));

        // Forms
        document.getElementById('hospitalForm')?.addEventListener('submit', (e) => this.handleAddHospital(e));
        document.getElementById('bedForm')?.addEventListener('submit', (e) => this.handleAddBed(e));
        document.getElementById('patientForm')?.addEventListener('submit', (e) => this.handleAddPatient(e));
        document.getElementById('appointmentForm')?.addEventListener('submit', (e) => this.handleAddAppointment(e));
        // Emergency form on login page (no login required)
        document.getElementById('emergencyForm')?.addEventListener('submit', (e) => this.handleEmergencyBooking(e));
        document.getElementById('themeForm')?.addEventListener('submit', (e) => this.handleThemeForm(e));

        // Populate emergency hospital select from saved hospitals (if any)
        const emgSelect = document.getElementById('emg_hospital');
        if (emgSelect) {
            const savedHosp = JSON.parse(localStorage.getItem('careflow_hospitals') || '[]');
            // Clear then add default
            emgSelect.innerHTML = '<option value="">Any hospital (nearest)</option>';
            savedHosp.forEach(h => {
                const opt = document.createElement('option');
                opt.value = h.name || h.id || h;
                opt.textContent = h.name || h;
                emgSelect.appendChild(opt);
            });
        }

        // Emergency page back button (added to emergency page markup)
        const emgBack = document.getElementById('emergencyBackBtn');
        if (emgBack) emgBack.addEventListener('click', (e) => { e.preventDefault(); this.showLoginPage(); });

        // Filters
        document.getElementById('hospitalFilter')?.addEventListener('input', () => this.filterHospitals());
        document.getElementById('hospitalFilter2')?.addEventListener('change', () => this.filterBeds());
        document.getElementById('statusFilter')?.addEventListener('change', () => this.filterBeds());
        document.getElementById('patientFilter')?.addEventListener('input', () => this.filterPatients());
        document.getElementById('appointmentStatusFilter')?.addEventListener('change', () => this.filterAppointments());

        // Reports
        document.getElementById('generateReportBtn')?.addEventListener('click', () => this.generateReport());
        document.getElementById('exportReportBtn')?.addEventListener('click', () => this.exportReport());

        // Modals
        this.setupModals();
    }

    setupModals() {
        const overlay = document.getElementById('modalOverlay');
        document.querySelectorAll('.modal').forEach(modal => {
            const closeBtn = modal.querySelector('.modal-close');
            const cancelBtn = modal.querySelector('.modal-cancel');

            closeBtn?.addEventListener('click', () => this.closeModal(modal.id));
            cancelBtn?.addEventListener('click', () => this.closeModal(modal.id));
        });

        overlay?.addEventListener('click', () => this.closeAllModals());
    }

    // ============================================
    // AUTHENTICATION
    // ============================================

    handleLogin(e) {
        e.preventDefault();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        const role = document.getElementById('role').value;

        if (!email || !password || !role) {
            this.showToast('Please fill all fields', 'error');
            return;
        }

        const user = this.users[email];
        if (user && user.password === this.hashPassword(password)) {
            this.currentUser = email;
            this.currentRole = role;
            localStorage.setItem('careflow_user', email);
            localStorage.setItem('careflow_role', role);

            this.loadMockData();
            this.showToast('Login successful!', 'success');
            this.showDashboard();
        } else {
            this.showToast('Invalid credentials', 'error');
        }
    }

    handleLogout() {
        if (confirm('Logout from CareFlow?')) {
            localStorage.removeItem('careflow_user');
            localStorage.removeItem('careflow_role');
            this.currentUser = null;
            this.currentRole = null;
            this.hospitals = [];
            this.beds = [];
            this.patients = [];
            this.appointments = [];
            this.showToast('Logged out successfully', 'success');
            this.showLoginPage();
        }
    }

    // ============================================
    // USER MANAGEMENT
    // ============================================

    loadUsers() {
        const saved = localStorage.getItem('careflow_users');
        if (saved) {
            this.users = JSON.parse(saved);
        } else {
            this.users = {
                'admin@careflow.com': {
                    email: 'admin@careflow.com',
                    password: this.hashPassword('admin123'),
                    role: 'admin'
                },
                'doctor@careflow.com': {
                    email: 'doctor@careflow.com',
                    password: this.hashPassword('doctor123'),
                    role: 'doctor'
                }
            };
            localStorage.setItem('careflow_users', JSON.stringify(this.users));
        }
    }

    hashPassword(password) {
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const char = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return Math.abs(hash).toString(16);
    }

    // ============================================
    // PAGE MANAGEMENT
    // ============================================

    showLoginPage() {
        document.getElementById('loginPage').classList.add('active');
        document.getElementById('dashboardPage').classList.remove('active');
    }

    showDashboard() {
        document.getElementById('loginPage').classList.remove('active');
        document.getElementById('dashboardPage').classList.add('active');

        const userInitial = this.currentUser.charAt(0).toUpperCase();
        document.getElementById('userName').textContent = this.currentUser.split('@')[0];
        document.getElementById('userAvatar').textContent = userInitial;
        document.getElementById('currentUserEmail').textContent = this.currentUser;
        document.getElementById('currentUserRole').textContent = this.currentRole.charAt(0).toUpperCase() + this.currentRole.slice(1);

        this.showSection('dashboard');
    }

    handleNavigation(e) {
        e.preventDefault();
        const section = e.target.getAttribute('data-page');
        if (section) this.showSection(section);
    }

    showSection(sectionName) {
        // Hide all sections
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));

        // Update nav
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        document.querySelector(`[data-page="${sectionName}"]`)?.classList.add('active');

        // Show selected section
        const section = document.getElementById(sectionName + 'Section');
        if (section) {
            section.classList.add('active');

            if (sectionName === 'dashboard') this.updateDashboard();
            else if (sectionName === 'hospitals') this.displayHospitals();
            else if (sectionName === 'beds') this.displayBeds();
            else if (sectionName === 'patients') this.displayPatients();
            else if (sectionName === 'appointments') this.displayAppointments();
            else if (sectionName === 'settings') this.updateSettings();
        }
    }

    showEmergencyPage(emgId) {
        const loginPage = document.getElementById('loginPage');
        const dashboardPage = document.getElementById('dashboardPage');
        const emergencyPage = document.getElementById('emergencyPage');
        if (loginPage) loginPage.classList.remove('active');
        if (dashboardPage) dashboardPage.classList.remove('active');
        if (emergencyPage) emergencyPage.classList.add('active');

        // render the emergency details and start a simulated tracker
        const emgs = JSON.parse(localStorage.getItem('careflow_emergencyAppointments') || '[]');
        const emg = emgs.find(x => x.id === emgId) || emgs[emgs.length - 1];
        this.renderEmergencyDetails(emg);
        
        // Initialize the map after a brief delay to ensure DOM is ready
        setTimeout(() => {
            this.initializeEmergencyMap(emg);
            this.startEmergencySimulation(emg.id);
        }, 100);
    }

    renderEmergencyDetails(emg) {
        if (!emg) return;

        // If the redesigned page elements exist, populate them directly
        const nameEl = document.getElementById('emgName');
        const phoneEl = document.getElementById('emgPhone');
        const hospEl = document.getElementById('emgHospital');
        const reasonEl = document.getElementById('emgReason');
        const statusText = document.getElementById('emgStatus');
        const bigEta = document.getElementById('emgBigEta');
        const progressEl = document.getElementById('emgProgress');
        const etaEl = document.getElementById('emgEta');

        if (nameEl) nameEl.textContent = emg.name || '-';
        if (phoneEl) phoneEl.textContent = emg.phone || '-';
        if (hospEl) hospEl.textContent = emg.hospital || 'Not specified';
        if (reasonEl) reasonEl.textContent = emg.reason || '-';
        if (statusText) statusText.textContent = 'Help is on the way';
        if (bigEta) bigEta.textContent = '--:--';
        if (progressEl) progressEl.style.width = '0%';
        if (etaEl) etaEl.textContent = 'Calculating...';

        // wire buttons on the redesigned page
        const backBtn = document.getElementById('emergencyBackBtn');
        if (backBtn) backBtn.addEventListener('click', (e) => { e.preventDefault(); this.showLoginPage(); this.stopAllEmergencySimulations(); });

        const callBtn = document.getElementById('callResponderBtn');
        if (callBtn) callBtn.addEventListener('click', () => { this.showToast('Calling responder (demo)...', 'success'); });

        // Fallback: if an older emergencyDetails container exists, populate it as before
        const container = document.getElementById('emergencyDetails');
        if (container && (!nameEl && !phoneEl && !hospEl)) {
            container.innerHTML = `
                <div class="emergency-row">
                    <div class="emg-label">Requester</div><div class="emg-value"><div class="big">${emg.name}</div><div class="muted">${emg.phone}</div></div>
                </div>
                <div class="emergency-row">
                    <div class="emg-label">Hospital</div><div class="emg-value"><div class="big">${emg.hospital || 'Not specified'}</div></div>
                </div>
                <div class="emergency-row">
                    <div class="emg-label">Reason</div><div class="emg-value">${emg.reason}</div>
                </div>
                <div class="emergency-row">
                    <div class="emg-label">Arrival</div>
                    <div class="emg-value">
                        <div class="progress-wrap"><div id="emgProgress" class="progress-bar"></div></div>
                        <div id="emgEta" class="eta">Calculating...</div>
                    </div>
                </div>
            `;
        }
    }

    startEmergencySimulation(emgId) {
        // clear any existing timer for this id
        this.emergencyTimers = this.emergencyTimers || {};
        if (this.emergencyTimers[emgId]) clearInterval(this.emergencyTimers[emgId]);

        // simulated ETA between 3 and 9 minutes
        const etaSeconds = Math.floor(Math.random() * (9 - 3 + 1) + 3) * 60;
        const start = Date.now();
        const end = start + etaSeconds * 1000;

        const progressEl = document.getElementById('emgProgress');
        const etaEl = document.getElementById('emgEta');

        const tick = () => {
            const now = Date.now();
            const remaining = Math.max(0, Math.round((end - now) / 1000));
            const percent = Math.min(100, Math.round(100 * (1 - (remaining / etaSeconds))));
            if (progressEl) progressEl.style.width = percent + '%';
            if (etaEl) {
                if (remaining <= 0) etaEl.textContent = 'Arrived — help is at your location';
                else {
                    const m = Math.floor(remaining / 60);
                    const s = remaining % 60;
                    etaEl.textContent = `ETA: ${m}m ${s}s`;
                }
            }

            if (remaining <= 0) {
                clearInterval(this.emergencyTimers[emgId]);
                delete this.emergencyTimers[emgId];
            }
        };

        // initial tick and interval
        tick();
        this.emergencyTimers[emgId] = setInterval(tick, 1000);
    }

    stopAllEmergencySimulations() {
        if (!this.emergencyTimers) return;
        Object.values(this.emergencyTimers).forEach(id => clearInterval(id));
        this.emergencyTimers = {};
    }

    initializeEmergencyMap(emg) {
        // If Google Maps is not available, show fallback
        if (typeof google === 'undefined' || !google.maps) {
            const mapEl = document.getElementById('emergencyMap');
            if (mapEl) mapEl.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;"><div style="text-align:center;color:var(--text-secondary);"><div style="font-size:1.2rem;margin-bottom:0.5rem;">📍</div><p>Map requires valid Google Maps API key</p><p style="font-size:0.85rem;margin-top:0.5rem;">Add your API key to index.html</p></div></div>';
            return;
        }

        const mapEl = document.getElementById('emergencyMap');
        if (!mapEl) return;

        // Default center (you can use user's actual location via Geolocation API)
        const defaultCenter = { lat: 40.7128, lng: -74.0060 }; // NYC
        const map = new google.maps.Map(mapEl, {
            zoom: 14,
            center: defaultCenter,
            styles: [
                { featureType: "poi", stylers: [{ visibility: "off" }] },
                { featureType: "transit", stylers: [{ visibility: "off" }] }
            ]
        });

        // Mark emergency location
        const emergencyMarker = new google.maps.Marker({
            position: defaultCenter,
            map: map,
            title: 'Your Emergency Location',
            icon: 'http://maps.google.com/mapfiles/ms/icons/yellow-dot.png'
        });

        // Mark ambulance (slightly offset)
        const ambulanceMarker = new google.maps.Marker({
            position: { lat: 40.7200, lng: -74.0100 },
            map: map,
            title: 'Ambulance • Unit 3',
            icon: 'http://maps.google.com/mapfiles/ms/icons/blue-dot.png'
        });

        // Add hospital markers from localStorage
        const hospitals = JSON.parse(localStorage.getItem('careflow_hospitals') || '[]');
        hospitals.forEach((h, i) => {
            // Simulate coordinates around the default center
            const lat = defaultCenter.lat + (Math.random() - 0.5) * 0.1;
            const lng = defaultCenter.lng + (Math.random() - 0.5) * 0.1;

            const hospitalMarker = new google.maps.Marker({
                position: { lat, lng },
                map: map,
                title: h.name || 'Hospital',
                icon: 'http://maps.google.com/mapfiles/ms/icons/red-dot.png'
            });

            // Add info window for each hospital
            const infoWindow = new google.maps.InfoWindow({
                content: `<div style="color:#000;padding:8px;font-size:0.9rem;"><strong>${h.name || 'Hospital'}</strong><br>${h.location || 'Location'}</div>`
            });

            hospitalMarker.addListener('click', () => {
                infoWindow.open(map, hospitalMarker);
            });
        });

        // Store map reference for potential updates
        this.currentEmergencyMap = map;
    }

    updateSettings() {
        document.getElementById('currentUserEmail').textContent = this.currentUser;
        document.getElementById('currentUserRole').textContent = this.currentRole.charAt(0).toUpperCase() + this.currentRole.slice(1);
    }

    // ============================================
    // DASHBOARD
    // ============================================

    updateDashboard() {
        this.updateKPICards();
        this.updateBedChart();
        this.updateHospitalList();
        this.updateActivityList();
    }

    updateKPICards() {
        const totalHospitals = this.hospitals.length;
        const availableBeds = this.beds.filter(b => b.status === 'available').length;
        const occupiedBeds = this.beds.filter(b => b.status === 'occupied').length;
        const totalBeds = this.beds.length || 1;
        const waitTime = (2 + (occupiedBeds / totalBeds)).toFixed(1);

        document.getElementById('totalHospitals').textContent = totalHospitals;
        document.getElementById('availableBeds').textContent = availableBeds;
        document.getElementById('occupiedBeds').textContent = occupiedBeds;
        document.getElementById('avgWaitTime').textContent = waitTime + ' hrs';
    }

    updateBedChart() {
        const statuses = {
            available: this.beds.filter(b => b.status === 'available').length,
            occupied: this.beds.filter(b => b.status === 'occupied').length,
            maintenance: this.beds.filter(b => b.status === 'maintenance').length
        };

        const total = Object.values(statuses).reduce((a, b) => a + b, 0) || 1;
        const labels = { available: '✓ Available', occupied: '● Occupied', maintenance: '⚙ Maintenance' };
        const colors = { available: 'available', occupied: 'occupied', maintenance: 'maintenance' };

        let html = '';
        Object.entries(statuses).forEach(([key, count]) => {
            const pct = Math.round((count / total) * 100);
            html += `
                <div class="status-bar">
                    <span class="status-label">${labels[key]}</span>
                    <div class="status-bar-inner">
                        <div class="status-bar-fill ${colors[key]}" style="width: ${pct}%">
                            ${pct > 5 ? pct + '%' : ''}
                        </div>
                    </div>
                    <span style="min-width: 50px; text-align: right; font-weight: 600;">${count}</span>
                </div>
            `;
        });

        document.getElementById('bedStatusChart').innerHTML = html || '<p>No bed data</p>';
    }

    updateHospitalList() {
        let html = '';
        this.hospitals.forEach((h, i) => {
            const avail = this.beds.filter(b => b.hospitalId === i && b.status === 'available').length;
            const occ = this.beds.filter(b => b.hospitalId === i && b.status === 'occupied').length;
            const total = avail + occ || 1;
            const pct = Math.round((occ / total) * 100);

            html += `
                <div class="hospital-item">
                    <h4>${h.name}</h4>
                    <div class="hospital-occupancy">
                        <div class="occupancy-bar">
                            <div class="occupancy-bar-fill" style="width: ${pct}%"></div>
                        </div>
                        <span class="occupancy-percent">${pct}%</span>
                    </div>
                </div>
            `;
        });

        document.getElementById('hospitalList').innerHTML = html || '<p style="text-align: center; color: #6B7280;">No hospitals</p>';
    }

    updateActivityList() {
        const recent = this.activities.slice(-5).reverse();
        let html = '';

        if (recent.length === 0) {
            html = '<p style="text-align: center; color: #6B7280;">No activity</p>';
        } else {
            recent.forEach(a => {
                html += `
                    <div class="activity-item">
                        <h4>${a.title}</h4>
                        <p>${a.description}</p>
                        <span class="activity-time">${a.timestamp}</span>
                    </div>
                `;
            });
        }

        document.getElementById('activityList').innerHTML = html;
    }

    // ============================================
    // HOSPITALS
    // ============================================

    displayHospitals() {
        this.updateHospitalSelects();

        let html = '';
        if (this.hospitals.length === 0) {
            html = '<tr><td colspan="7" style="text-align: center; padding: 2rem;">No hospitals. Add one to start.</td></tr>';
        } else {
            this.hospitals.forEach((h, i) => {
                const avail = this.beds.filter(b => b.hospitalId === i && b.status === 'available').length;
                const occ = this.beds.filter(b => b.hospitalId === i && b.status === 'occupied').length;
                const total = avail + occ;
                const pct = total > 0 ? Math.round((occ / total) * 100) : 0;

                html += `
                    <tr>
                        <td><strong>${h.name}</strong></td>
                        <td>${h.location}</td>
                        <td>${total}</td>
                        <td><span class="badge confirmed">${avail}</span></td>
                        <td><span class="badge pending">${occ}</span></td>
                        <td>${pct}%</td>
                        <td>
                            <button class="btn btn-primary btn-small" onclick="app.editHospital(${i})">Edit</button>
                            <button class="btn btn-secondary btn-small" onclick="app.deleteHospital(${i})">Delete</button>
                        </td>
                    </tr>
                `;
            });
        }

        document.getElementById('hospitalsTableBody').innerHTML = html;
    }

    handleAddHospital(e) {
        e.preventDefault();

        const inputs = e.target.querySelectorAll('input');
        const hospital = {
            name: inputs[0].value,
            location: inputs[1].value,
            contact: inputs[2].value,
            email: inputs[3].value,
            totalBeds: parseInt(inputs[4].value)
        };

        this.hospitals.push(hospital);
        this.activities.push({
            title: `Hospital Added: ${hospital.name}`,
            description: `New hospital with ${hospital.totalBeds} beds`,
            timestamp: new Date().toLocaleString()
        });

        this.showToast(`${hospital.name} added!`, 'success');
        this.closeModal('hospitalModal');
        e.target.reset();
        this.displayHospitals();
        this.updateDashboard();
    }

    editHospital(i) {
        const newName = prompt('Edit name:', this.hospitals[i].name);
        if (newName) {
            this.hospitals[i].name = newName;
            this.showToast('Hospital updated', 'success');
            this.displayHospitals();
            this.updateDashboard();
        }
    }

    deleteHospital(i) {
        if (confirm(`Delete "${this.hospitals[i].name}"?`)) {
            const h = this.hospitals.splice(i, 1)[0];
            this.activities.push({
                title: `Hospital Deleted: ${h.name}`,
                description: 'Hospital removed',
                timestamp: new Date().toLocaleString()
            });
            this.showToast('Hospital deleted', 'success');
            this.displayHospitals();
            this.updateDashboard();
        }
    }

    filterHospitals() {
        const term = document.getElementById('hospitalFilter').value.toLowerCase();
        document.querySelectorAll('#hospitalsTableBody tr').forEach(row => {
            row.style.display = row.textContent.toLowerCase().includes(term) ? '' : 'none';
        });
    }

    updateHospitalSelects() {
        const html = '<option value="">-- Select Hospital --</option>' +
            this.hospitals.map((h, i) => `<option value="${i}">${h.name}</option>`).join('');

        document.getElementById('bedHospitalSelect').innerHTML = html;
        document.getElementById('appointmentHospitalSelect').innerHTML = html;

        const filter2 = document.getElementById('hospitalFilter2');
        if (filter2) {
            filter2.innerHTML = '<option value="">All Hospitals</option>' +
                this.hospitals.map((h, i) => `<option value="${i}">${h.name}</option>`).join('');
        }
    }

    // ============================================
    // BEDS
    // ============================================

    displayBeds() {
        this.updateHospitalSelects();

        let html = '';
        if (this.beds.length === 0) {
            html = '<p style="text-align: center; color: #6B7280; padding: 2rem;">No beds. Add one to start.</p>';
        } else {
            this.beds.forEach((b, i) => {
                const h = this.hospitals[b.hospitalId] || {};
                html += `
                    <div class="bed-card ${b.status}">
                        <div class="bed-number">${b.number}</div>
                        <div class="bed-ward">${b.ward}</div>
                        <div class="bed-status ${b.status}">${b.status.toUpperCase()}</div>
                        <small>${h.name || 'N/A'}</small>
                        <div style="margin-top: 0.5rem; display: flex; gap: 0.25rem;">
                            <button class="btn btn-primary btn-small" onclick="app.toggleBedStatus(${i})" style="flex: 1;">Toggle</button>
                            <button class="btn btn-secondary btn-small" onclick="app.deleteBed(${i})" style="flex: 1;">Delete</button>
                        </div>
                    </div>
                `;
            });
        }

        document.getElementById('bedsGrid').innerHTML = html;
    }

    handleAddBed(e) {
        e.preventDefault();

        const form = e.target;
        const select = form.querySelectorAll('select');
        const inputs = form.querySelectorAll('input');

        const bed = {
            hospitalId: parseInt(select[0].value),
            ward: inputs[0].value,
            number: inputs[1].value,
            status: select[1].value
        };

        this.beds.push(bed);
        const h = this.hospitals[bed.hospitalId];
        this.activities.push({
            title: `Bed Added: ${bed.number}`,
            description: `New bed in ${bed.ward} at ${h?.name || 'Hospital'}`,
            timestamp: new Date().toLocaleString()
        });

        this.showToast(`Bed "${bed.number}" added!`, 'success');
        this.closeModal('bedModal');
        form.reset();
        this.displayBeds();
        this.updateDashboard();
    }

    toggleBedStatus(i) {
        const statuses = ['available', 'occupied', 'maintenance'];
        const current = statuses.indexOf(this.beds[i].status);
        this.beds[i].status = statuses[(current + 1) % statuses.length];
        this.showToast(`Bed status: ${this.beds[i].status.toUpperCase()}`, 'success');
        this.displayBeds();
        this.updateDashboard();
    }

    deleteBed(i) {
        if (confirm(`Delete bed "${this.beds[i].number}"?`)) {
            const b = this.beds.splice(i, 1)[0];
            this.activities.push({
                title: `Bed Deleted: ${b.number}`,
                description: 'Bed removed',
                timestamp: new Date().toLocaleString()
            });
            this.showToast('Bed deleted', 'success');
            this.displayBeds();
            this.updateDashboard();
        }
    }

    filterBeds() {
        const status = document.getElementById('statusFilter').value;
        document.querySelectorAll('.bed-card').forEach(card => {
            card.style.display = !status || card.classList.contains(status) ? '' : 'none';
        });
    }

    // ============================================
    // PATIENTS
    // ============================================

    displayPatients() {
        this.updatePatientSelects();

        let html = '';
        if (this.patients.length === 0) {
            html = '<tr><td colspan="6" style="text-align: center; padding: 2rem;">No patients. Register one to start.</td></tr>';
        } else {
            this.patients.forEach((p, i) => {
                const h = this.hospitals[p.hospitalId] || {};
                html += `
                    <tr>
                        <td><strong>${p.name}</strong></td>
                        <td>${p.idNumber}</td>
                        <td>${p.contact}</td>
                        <td>${h.name || 'Not admitted'}</td>
                        <td><span class="badge ${p.status}">${p.status.charAt(0).toUpperCase() + p.status.slice(1)}</span></td>
                        <td>
                            <button class="btn btn-primary btn-small" onclick="app.editPatient(${i})">Edit</button>
                            <button class="btn btn-secondary btn-small" onclick="app.deletePatient(${i})">Delete</button>
                        </td>
                    </tr>
                `;
            });
        }

        document.getElementById('patientsTableBody').innerHTML = html;
    }

    handleAddPatient(e) {
        e.preventDefault();

        const inputs = e.target.querySelectorAll('input');
        const patient = {
            name: inputs[0].value,
            idNumber: inputs[1].value,
            contact: inputs[2].value,
            email: inputs[3].value,
            status: 'pending',
            hospitalId: null
        };

        this.patients.push(patient);
        this.activities.push({
            title: `Patient Registered: ${patient.name}`,
            description: `ID: ${patient.idNumber}`,
            timestamp: new Date().toLocaleString()
        });

        this.showToast(`${patient.name} registered!`, 'success');
        this.closeModal('patientModal');
        e.target.reset();
        this.displayPatients();
    }

    editPatient(i) {
        const newName = prompt('Edit name:', this.patients[i].name);
        if (newName) {
            this.patients[i].name = newName;
            this.showToast('Patient updated', 'success');
            this.displayPatients();
        }
    }

    deletePatient(i) {
        if (confirm(`Delete "${this.patients[i].name}"?`)) {
            const p = this.patients.splice(i, 1)[0];
            this.activities.push({
                title: `Patient Deleted: ${p.name}`,
                description: 'Patient removed',
                timestamp: new Date().toLocaleString()
            });
            this.showToast('Patient deleted', 'success');
            this.displayPatients();
        }
    }

    filterPatients() {
        const term = document.getElementById('patientFilter').value.toLowerCase();
        document.querySelectorAll('#patientsTableBody tr').forEach(row => {
            row.style.display = row.textContent.toLowerCase().includes(term) ? '' : 'none';
        });
    }

    updatePatientSelects() {
        const html = '<option value="">-- Select Patient --</option>' +
            this.patients.map((p, i) => `<option value="${i}">${p.name}</option>`).join('');
        document.getElementById('appointmentPatientSelect').innerHTML = html;
    }

    // ============================================
    // APPOINTMENTS
    // ============================================

    displayAppointments() {
        this.updatePatientSelects();
        this.updateHospitalSelects();

        let html = '';
        if (this.appointments.length === 0) {
            html = '<tr><td colspan="6" style="text-align: center; padding: 2rem;">No appointments. Book one to start.</td></tr>';
        } else {
            this.appointments.forEach((a, i) => {
                const p = this.patients[a.patientId] || {};
                const h = this.hospitals[a.hospitalId] || {};
                const date = new Date(a.date).toLocaleString();

                html += `
                    <tr>
                        <td><strong>${p.name || 'Unknown'}</strong></td>
                        <td>${date}</td>
                        <td>${h.name || 'N/A'}</td>
                        <td>${a.doctor}</td>
                        <td><span class="badge ${a.status}">${a.status.charAt(0).toUpperCase() + a.status.slice(1)}</span></td>
                        <td>
                            <button class="btn btn-primary btn-small" onclick="app.toggleAppointmentStatus(${i})">Toggle</button>
                            <button class="btn btn-secondary btn-small" onclick="app.deleteAppointment(${i})">Cancel</button>
                        </td>
                    </tr>
                `;
            });
        }

        document.getElementById('appointmentsTableBody').innerHTML = html;
    }

    handleAddAppointment(e) {
        e.preventDefault();

        const selects = e.target.querySelectorAll('select');
        const inputs = e.target.querySelectorAll('input');

        const apt = {
            patientId: parseInt(selects[0].value),
            hospitalId: parseInt(selects[1].value),
            date: inputs[0].value,
            doctor: inputs[1].value,
            status: 'pending'
        };

        if (apt.patientId < 0 || apt.hospitalId < 0) {
            this.showToast('Select patient and hospital', 'error');
            return;
        }

        this.appointments.push(apt);
        const p = this.patients[apt.patientId];
        this.activities.push({
            title: `Appointment Booked: ${p?.name || 'Patient'}`,
            description: `With ${apt.doctor}`,
            timestamp: new Date().toLocaleString()
        });

        this.showToast('Appointment booked!', 'success');
        this.closeModal('appointmentModal');
        e.target.reset();
        this.displayAppointments();
    }

    // Emergency booking from login page (no auth required)
    handleEmergencyBooking(e) {
        e.preventDefault();
        const form = e.target;
        const name = form.querySelector('input[name="emg_name"]')?.value?.trim();
        const phone = form.querySelector('input[name="emg_phone"]')?.value?.trim();
        const reason = form.querySelector('input[name="emg_reason"]')?.value?.trim();
        const hospital = form.querySelector('select[name="emg_hospital"]')?.value || '';

        if (!name || !phone || !reason) {
            this.showToast('Please provide name, phone and reason', 'error');
            return;
        }

        const emg = {
            id: 'emg_' + Date.now(),
            name,
            phone,
            reason,
            hospital,
            status: 'emergency',
            createdAt: new Date().toISOString()
        };

        // Persist emergency appointments separately so admins can review them later
        const key = 'careflow_emergencyAppointments';
        const saved = JSON.parse(localStorage.getItem(key) || '[]');
        saved.push(emg);
        localStorage.setItem(key, JSON.stringify(saved));

        // Also record an activity if activities exist
        this.activities.push({
            title: `Emergency Booking: ${name}`,
            description: reason + (hospital ? ` — ${hospital}` : ''),
            timestamp: new Date().toLocaleString(),
            type: 'emergency'
        });

        this.showToast('Emergency appointment booked. Help is on the way.', 'success');
        // Navigate to the emergency tracking page for this request
        this.showEmergencyPage(emg.id);
        form.reset();
    }

    toggleAppointmentStatus(i) {
        const statuses = ['pending', 'confirmed', 'completed'];
        const current = statuses.indexOf(this.appointments[i].status);
        this.appointments[i].status = statuses[(current + 1) % statuses.length];
        this.showToast(`Status: ${this.appointments[i].status.toUpperCase()}`, 'success');
        this.displayAppointments();
    }

    deleteAppointment(i) {
        if (confirm('Cancel this appointment?')) {
            this.appointments.splice(i, 1);
            this.showToast('Appointment cancelled', 'success');
            this.displayAppointments();
        }
    }

    filterAppointments() {
        const term = document.getElementById('appointmentStatusFilter').value.toLowerCase();
        document.querySelectorAll('#appointmentsTableBody tr').forEach(row => {
            row.style.display = !term || row.textContent.toLowerCase().includes(term) ? '' : 'none';
        });
    }

    // ============================================
    // REPORTS
    // ============================================

    generateReport() {
        const type = document.getElementById('reportType').value;
        const start = document.getElementById('reportStartDate').value;
        const end = document.getElementById('reportEndDate').value;

        if (!start || !end) {
            this.showToast('Select start and end dates', 'error');
            return;
        }

        const html = `
            <div class="card" style="margin-top: 2rem;">
                <h3>${type.toUpperCase()} Report</h3>
                <p><strong>Period:</strong> ${start} to ${end}</p>
                <p><strong>Generated:</strong> ${new Date().toLocaleString()}</p>
                <hr style="margin: 1rem 0; border: none; border-top: 1px solid #E5E7EB;">
                <div>
                    <h4>Summary</h4>
                    <ul style="margin-left: 1.5rem;">
                        <li>Hospitals: <strong>${this.hospitals.length}</strong></li>
                        <li>Total Beds: <strong>${this.beds.length}</strong></li>
                        <li>Patients: <strong>${this.patients.length}</strong></li>
                        <li>Appointments: <strong>${this.appointments.length}</strong></li>
                    </ul>
                </div>
            </div>
        `;

        document.getElementById('reportContainer').innerHTML = html;
        this.showToast('Report generated!', 'success');
    }

    exportReport() {
        const type = document.getElementById('reportType').value;
        const start = document.getElementById('reportStartDate').value;
        const end = document.getElementById('reportEndDate').value;

        if (!start || !end) {
            this.showToast('Generate report first', 'error');
            return;
        }

        const content = `CareFlow HMS Report
Type: ${type.toUpperCase()}
Period: ${start} to ${end}
Generated: ${new Date().toLocaleString()}

SUMMARY
======
Hospitals: ${this.hospitals.length}
Total Beds: ${this.beds.length}
Patients: ${this.patients.length}
Appointments: ${this.appointments.length}
`;

        const element = document.createElement('a');
        element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
        element.setAttribute('download', `careflow-${type}-report.txt`);
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);

        this.showToast('Report exported!', 'success');
    }

    // ============================================
    // THEMES
    // ============================================

    handleThemeForm(e) {
        e.preventDefault();
        const theme = document.querySelector('input[name="theme"]:checked')?.value || 'light';
        this.applyTheme(theme);
        this.showToast('Theme applied!', 'success');
    }

    applyTheme(theme) {
        document.body.classList.remove('theme-light', 'theme-dark', 'theme-blue', 'theme-green');
        document.body.classList.add(`theme-${theme}`);
        localStorage.setItem('careflow_theme', theme);
    }

    loadTheme() {
        const theme = localStorage.getItem('careflow_theme') || 'light';
        this.applyTheme(theme);
        const radio = document.querySelector(`input[name="theme"][value="${theme}"]`);
        if (radio) radio.checked = true;
    }

    resetTheme() {
        this.applyTheme('light');
        const radio = document.querySelector('input[name="theme"][value="light"]');
        if (radio) radio.checked = true;
        this.showToast('Theme reset', 'success');
    }

    // ============================================
    // MODALS
    // ============================================

    openModal(id) {
        const modal = document.getElementById(id);
        const overlay = document.getElementById('modalOverlay');
        if (modal) {
            modal.classList.add('active');
            overlay.classList.add('active');
        }
    }

    closeModal(id) {
        const modal = document.getElementById(id);
        if (modal) modal.classList.remove('active');

        const openModals = document.querySelectorAll('.modal.active');
        if (openModals.length === 0) {
            document.getElementById('modalOverlay').classList.remove('active');
        }
    }

    closeAllModals() {
        document.querySelectorAll('.modal.active').forEach(m => m.classList.remove('active'));
        document.getElementById('modalOverlay').classList.remove('active');
    }

    // ============================================
    // NOTIFICATIONS
    // ============================================

    showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        if (toast) {
            toast.textContent = message;
            toast.className = `toast show ${type}`;
            setTimeout(() => toast.classList.remove('show'), 3000);
        }
    }

    // ============================================
    // MOCK DATA
    // ============================================

    loadMockData() {
        if (this.hospitals.length > 0) return; // Already loaded

        this.hospitals = [
            {
                name: 'Central Medical Hospital',
                location: '123 Health Street',
                contact: '(555) 123-4567',
                email: 'info@central.com',
                totalBeds: 150
            },
            {
                name: 'Sunshine Care Hospital',
                location: '456 Wellness Ave',
                contact: '(555) 234-5678',
                email: 'info@sunshine.com',
                totalBeds: 200
            }
        ];

        const wards = ['ICU', 'General', 'Emergency', 'Surgery'];
        const statuses = ['available', 'occupied', 'maintenance'];

        for (let h = 0; h < this.hospitals.length; h++) {
            for (let b = 1; b <= 20; b++) {
                this.beds.push({
                    hospitalId: h,
                    number: `${String.fromCharCode(65 + h)}-${String(b).padStart(3, '0')}`,
                    ward: wards[Math.floor(Math.random() * wards.length)],
                    status: statuses[Math.floor(Math.random() * statuses.length)]
                });
            }
        }

        this.patients = [
            {
                name: 'John Doe',
                idNumber: 'ID-001',
                contact: '(555) 111-2222',
                email: 'john@email.com',
                status: 'admitted',
                hospitalId: 0
            },
            {
                name: 'Jane Smith',
                idNumber: 'ID-002',
                contact: '(555) 333-4444',
                email: 'jane@email.com',
                status: 'pending',
                hospitalId: null
            }
        ];

        this.appointments = [
            {
                patientId: 1,
                hospitalId: 0,
                date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().slice(0, 16),
                doctor: 'Dr. Sarah Johnson',
                status: 'confirmed'
            }
        ];

        this.activities = [
            {
                title: 'System Initialized',
                description: 'CareFlow HMS is ready',
                timestamp: new Date().toLocaleString()
            }
        ];
    }
}

// Initialize app on page load
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new CareFlowHMS();
});
