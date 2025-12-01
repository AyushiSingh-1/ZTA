// Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    
    // Toast notification function
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `fixed top-4 right-4 px-6 py-3 rounded-lg text-white font-semibold shadow-lg z-50 animate-slide-in ${
            type === 'success' ? 'bg-green-600' : 'bg-red-600'
        }`;
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.add('animate-slide-out');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
    
    // Modal function
    function showModal(title, content, onConfirm) {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black/50 flex items-center justify-center z-50';
        modal.innerHTML = `
            <div class="bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4">
                <h3 class="text-xl font-bold text-white mb-4">${title}</h3>
                <div class="text-slate-300 mb-6">${content}</div>
                <div class="flex justify-end gap-3">
                    <button class="cancel-btn px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700">Cancel</button>
                    <button class="confirm-btn px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700">Confirm</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        
        modal.querySelector('.cancel-btn').addEventListener('click', () => modal.remove());
        modal.querySelector('.confirm-btn').addEventListener('click', () => {
            if (onConfirm) onConfirm();
            modal.remove();
        });
    }
    
    // User Dashboard
    if (document.getElementById('profile-form')) {
        // Profile update
        document.getElementById('profile-form').addEventListener('submit', function(e) {
            e.preventDefault();
            showToast('Profile updated successfully!');
        });
        
        // MFA toggle
        const mfaToggle = document.getElementById('user-mfa-toggle');
        if (mfaToggle) {
            mfaToggle.addEventListener('change', function() {
                const status = this.checked ? 'Enabled' : 'Disabled';
                document.getElementById('mfa-status-text').textContent = status;
                document.getElementById('mfa-status-text').className = `font-semibold ${
                    this.checked ? 'text-green-600' : 'text-red-600'
                }`;
                showToast(`MFA ${status.toLowerCase()} successfully!`);
            });
        }
        
        // Change password
        document.getElementById('change-password-btn')?.addEventListener('click', function() {
            showModal(
                'Change Password',
                '<input type="password" placeholder="New Password" class="w-full px-3 py-2 bg-gray-700 text-white rounded mb-3"><input type="password" placeholder="Confirm Password" class="w-full px-3 py-2 bg-gray-700 text-white rounded">',
                () => showToast('Password changed successfully!')
            );
        });
        
        // Load user activity
        loadUserActivity();
    }
    
    // Guest Dashboard
    if (document.getElementById('upgrade-account-btn')) {
        document.getElementById('upgrade-account-btn').addEventListener('click', function() {
            showModal(
                'Upgrade Request',
                'Are you sure you want to request an account upgrade? An administrator will review your request.',
                () => showToast('Upgrade request submitted!')
            );
        });
    }
    
    // Admin Dashboard
    if (document.getElementById('user-management-table')) {
        loadUserManagement();
        loadAccessLogs();
        loadSystemMonitoring();
        
        // MFA toggle for all users
        document.getElementById('mfa-toggle')?.addEventListener('change', function() {
            showModal(
                'Require MFA',
                `Are you sure you want to ${this.checked ? 'enable' : 'disable'} MFA requirement for all users?`,
                () => showToast(`MFA requirement ${this.checked ? 'enabled' : 'disabled'}!`)
            );
        });
        
        // Reset password
        document.getElementById('reset-password-btn')?.addEventListener('click', function() {
            const username = document.getElementById('reset-user-input').value;
            if (username) {
                showModal(
                    'Reset Password',
                    `Reset password for user: ${username}?`,
                    () => {
                        showToast(`Password reset link sent to ${username}!`);
                        document.getElementById('reset-user-input').value = '';
                    }
                );
            }
        });
        
        // Export logs
        document.getElementById('export-logs-btn')?.addEventListener('click', function() {
            showToast('Exporting logs...', 'success');
            setTimeout(() => showToast('Logs exported successfully!'), 1000);
        });
        
        // Log filter
        document.getElementById('log-filter')?.addEventListener('input', function() {
            filterLogs(this.value);
        });
    }
    
    // Load functions
    function loadUserActivity() {
        const activityTable = document.getElementById('user-activity-table');
        if (!activityTable) return;
        
        const activities = [
            { time: '2024-01-15 10:30', action: 'Login', details: 'Successful login' },
            { time: '2024-01-15 11:45', action: 'Profile Update', details: 'Email changed' },
            { time: '2024-01-14 14:20', action: 'Password Change', details: 'Password updated' },
            { time: '2024-01-14 09:15', action: 'Login', details: 'Successful login' },
        ];
        
        activityTable.innerHTML = activities.map(activity => `
            <tr class="border-b border-gray-700">
                <td class="px-6 py-4">${activity.time}</td>
                <td class="px-6 py-4">${activity.action}</td>
                <td class="px-6 py-4">${activity.details}</td>
            </tr>
        `).join('');
    }
    
    function loadUserManagement() {
        const userTable = document.getElementById('user-management-table');
        if (!userTable) return;
        
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const allUsers = [
            { username: 'admin', role: 'Admin', mfa: 'Enabled' },
            ...users.map(u => ({ username: u.username, role: u.role, mfa: 'Disabled' }))
        ];
        
        userTable.innerHTML = allUsers.map(user => `
            <tr class="border-b border-gray-700">
                <td class="px-6 py-4">${user.username}</td>
                <td class="px-6 py-4"><span class="px-3 py-1 rounded-full text-xs ${
                    user.role === 'Admin' ? 'bg-red-900/30 text-red-400' :
                    user.role === 'User' ? 'bg-blue-900/30 text-blue-400' :
                    'bg-gray-900/30 text-gray-400'
                }">${user.role}</span></td>
                <td class="px-6 py-4"><span class="px-3 py-1 rounded-full text-xs ${
                    user.mfa === 'Enabled' ? 'bg-green-900/30 text-green-400' : 'bg-red-900/30 text-red-400'
                }">${user.mfa}</span></td>
                <td class="px-6 py-4 text-right">
                    <button class="text-violet-400 hover:text-violet-300 mx-1">Edit</button>
                    <button class="text-red-400 hover:text-red-300 mx-1">Delete</button>
                </td>
            </tr>
        `).join('');
    }
    
    function loadAccessLogs() {
        const logsTable = document.getElementById('access-logs-table');
        if (!logsTable) return;
        
        const logs = [
            { time: '2025-10-11 11:10', user: 'ayushi', role: 'User', action: 'Login Successful' },
            { time: '2025-10-11 10:25', user: 'admin', role: 'Admin', action: 'Dashboard Access' },
            { time: '2025-10-10 10:20', user: 'guest_user', role: 'Guest', action: 'Login Successful' },
            { time: '2025-09-15 11:15', user: 'jane_smith', role: 'User', action: 'Profile Update' },
            { time: '2025-09-15 21:10', user: 'admin', role: 'Admin', action: 'User Management' },
        ];
        
        logsTable.innerHTML = logs.map(log => `
            <tr class="border-b border-gray-700">
                <td class="px-6 py-4">${log.time}</td>
                <td class="px-6 py-4">${log.user}</td>
                <td class="px-6 py-4">${log.role}</td>
                <td class="px-6 py-4">${log.action}</td>
            </tr>
        `).join('');
    }
    
    function loadSystemMonitoring() {
        const statsContainer = document.getElementById('system-monitoring-stats');
        if (!statsContainer) return;
        
        const stats = [
            { label: 'Total Users', value: '127', color: 'text-blue-400' },
            { label: 'Active Sessions', value: '45', color: 'text-green-400' },
            { label: 'Failed Logins (24h)', value: '3', color: 'text-red-400' },
            { label: 'System Uptime', value: '99.9%', color: 'text-violet-400' },
        ];
        
        statsContainer.innerHTML = stats.map(stat => `
            <div class="flex justify-between items-center py-2 border-b border-gray-700 last:border-0">
                <span class="text-slate-300">${stat.label}</span>
                <span class="${stat.color} font-bold text-lg">${stat.value}</span>
            </div>
        `).join('');
    }
    
    function filterLogs(searchTerm) {
        const rows = document.querySelectorAll('#access-logs-table tr');
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(searchTerm.toLowerCase()) ? '' : 'none';
        });
    }
});

// Add custom animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slide-in {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slide-out {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    .animate-slide-in { animation: slide-in 0.3s ease forwards; }
    .animate-slide-out { animation: slide-out 0.3s ease forwards; }
`;
document.head.appendChild(style);