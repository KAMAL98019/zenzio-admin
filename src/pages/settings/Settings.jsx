import React, { useState } from 'react';
import { Search, Bell, Edit2, Trash2, Eye, FileText, ChevronLeft, ChevronRight } from 'lucide-react';

const Settings = () => {
    const [activeTab, setActiveTab] = useState('general');
    const [platformName, setPlatformName] = useState('Choozy Platform');
    const [currency, setCurrency] = useState('USD (US Dollar)');
    const [timezone, setTimezone] = useState('UTC-8 (Pacific Time)');

    const [notifications, setNotifications] = useState({
        newOrder: { email: true, sms: false },
        paymentReceived: { email: true, sms: true },
        productLowStock: { email: true, sms: false },
        newUserRegistration: { email: false, sms: false },
        systemAlerts: { email: true, sms: true }
    });

    const [stripeEnabled, setStripeEnabled] = useState(true);
    const [paypalEnabled, setPaypalEnabled] = useState(false);
    const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);

    const adminAccounts = [
        { id: 1, name: 'John Doe', email: 'john@choozy.com', role: 'Admin', lastActive: 'Just now' },
        { id: 2, name: 'Jane Smith', email: 'jane.smith@choozy.com', role: 'Platform Manager', lastActive: '2 hours ago' },
        { id: 3, name: 'Robert Johnson', email: 'robert.j@choozy.com', role: 'Content Editor', lastActive: 'Yesterday' },
        { id: 4, name: 'Emily Davis', email: 'emily.davis@choozy.com', role: 'Support Admin', lastActive: '3 days ago' }
    ];

    const systemLogs = [
        { timestamp: '2023-10-14 02:34', eventType: 'Login', user: 'jane.doe@choozy.com', description: 'Successful login', ip: '192.168.0.1' },
        { timestamp: '2023-10-13 15:22', eventType: 'Settings', user: 'jane.smith@choozy.com', description: 'Updated payment gateway settings', ip: '192.168.0.13' },
        { timestamp: '2023-10-13 11:40:02', eventType: 'User', user: 'system', description: 'Database connection timeout', ip: '192.168.0.1' },
        { timestamp: '2023-10-13 09:28:46', eventType: 'Security', user: 'admin@choozy.com', description: 'Failed login attempt', ip: '192.168.0.102' },
        { timestamp: '2023-10-13 06:56:19', eventType: 'Admin', user: 'jane.doe@choozy.com', description: 'Added new admin user', ip: '192.168.0.1' }
    ];

    const legalDocs = [
        { title: 'Privacy Policy', lastUpdated: 'Oct 14, 2025' },
        { title: 'Terms of Service', lastUpdated: 'Oct 14, 2025' },
        { title: 'Cookie Policy', lastUpdated: 'Jan 20, 2023' },
        { title: 'GDPR Compliance', lastUpdated: 'May 02, 2023' }
    ];

    const tabs = [
        { id: 'general', label: 'General' },
        { id: 'admin', label: 'Admin Accounts' },
        { id: 'notifications', label: 'Notifications' },
        { id: 'payment', label: 'Payment Gateways' },
        { id: 'security', label: 'Security' },
        { id: 'logs', label: 'System Logs' },
        { id: 'legal', label: 'Legal Documents' }
    ];

    const toggleNotification = (key, type) => {
        setNotifications(prev => ({
            ...prev,
            [key]: { ...prev[key], [type]: !prev[key][type] }
        }));
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <div className="bg-white border-b border-gray-200 px-6 py-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-xl font-semibold text-gray-900">Settings</h1>
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <Search
                                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                                size={16}
                            />
                            <input
                                type="text"
                                placeholder=""
                                className="pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500 w-64"
                            />
                        </div>


                    </div>
                </div>
            </div>

            <div className="bg-white border-b border-gray-200">
                <div className="px-6">
                    <div className="flex gap-1">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === tab.id ? 'border-red-500 text-red-600' : 'border-transparent text-gray-600 hover:text-gray-900'
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
                {activeTab === 'general' && (
                    <div className="max-w-4xl">
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                            <h2 className="text-lg font-semibold text-gray-900 mb-6">General Settings</h2>
                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Platform Name</label>
                                        <input type="text" value={platformName} onChange={(e) => setPlatformName(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Default Currency</label>
                                        <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500">
                                            <option>USD (US Dollar)</option>
                                            <option>INR (Indian Rupee)</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Timezone</label>
                                    <select value={timezone} onChange={(e) => setTimezone(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500">
                                        <option>UTC-8 (Pacific Time)</option>
                                        <option>UTC+5:30 (India Standard Time)</option>
                                    </select>
                                </div>
                            </div>
                            <button className="mt-6 px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">Save Changes</button>
                        </div>
                    </div>
                )}

                {activeTab === 'admin' && (
                    <div className="max-w-6xl">
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                                <h2 className="text-lg font-semibold text-gray-900">Admin Accounts</h2>
                                <div className="flex gap-2">
                                    <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm hover:bg-gray-50">Manage Permissions</button>
                                    <button className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600">Add New Admin</button>
                                </div>
                            </div>
                            <table className="w-full">
                                <thead className="bg-gray-50 border-b border-gray-200">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Active</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Options</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {adminAccounts.map(admin => (
                                        <tr key={admin.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 text-sm font-medium">
                                                        {admin.name.split(' ').map(n => n[0]).join('')}
                                                    </div>
                                                    <span className="text-sm font-medium text-gray-900">{admin.name}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600">{admin.email}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${admin.role === 'Admin' ? 'bg-red-100 text-red-700' :
                                                        admin.role === 'Platform Manager' ? 'bg-blue-100 text-blue-700' :
                                                            admin.role === 'Content Editor' ? 'bg-green-100 text-green-700' : 'bg-purple-100 text-purple-700'
                                                    }`}>
                                                    {admin.role}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600">{admin.lastActive}</td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <button className="p-1.5 hover:bg-gray-100 rounded"><Edit2 className="w-4 h-4 text-gray-600" /></button>
                                                    <button className="p-1.5 hover:bg-gray-100 rounded"><Trash2 className="w-4 h-4 text-gray-600" /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'notifications' && (
                    <div className="max-w-4xl">
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                            <h2 className="text-lg font-semibold text-gray-900 mb-6">Notification Settings</h2>
                            <div className="space-y-4">
                                {Object.entries(notifications).map(([key, value]) => (
                                    <div key={key} className="flex items-center justify-between py-4 border-b border-gray-200 last:border-0">
                                        <div>
                                            <h3 className="text-sm font-medium text-gray-900">
                                                {key === 'newOrder' ? 'New Order' : key === 'paymentReceived' ? 'Payment Received' : key === 'productLowStock' ? 'Product Low Stock' : key === 'newUserRegistration' ? 'New User Registration' : 'System Alerts'}
                                            </h3>
                                            <p className="text-xs text-gray-500 mt-1">
                                                {key === 'newOrder' ? 'Receive notifications when a new order is placed' : key === 'paymentReceived' ? 'Get alerts when a payment is successfully processed' : key === 'productLowStock' ? 'Receive alerts when product inventory is low' : key === 'newUserRegistration' ? 'Receive a note when a new user registers' : 'Receive important system alerts and warnings'}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs text-gray-600">Email</span>
                                                <button onClick={() => toggleNotification(key, 'email')} className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${value.email ? 'bg-red-500' : 'bg-gray-300'}`}>
                                                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${value.email ? 'translate-x-5' : 'translate-x-0.5'}`} />
                                                </button>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs text-gray-600">SMS</span>
                                                <button onClick={() => toggleNotification(key, 'sms')} className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${value.sms ? 'bg-red-500' : 'bg-gray-300'}`}>
                                                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${value.sms ? 'translate-x-5' : 'translate-x-0.5'}`} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button className="mt-6 px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">Save Changes</button>
                        </div>
                    </div>
                )}

                {activeTab === 'payment' && (
                    <div className="max-w-4xl">
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                            <h2 className="text-lg font-semibold text-gray-900 mb-6">Payment Gateway Settings</h2>
                            <div className="mb-6 pb-6 border-b border-gray-200">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                            <span className="text-blue-600 font-semibold text-sm">S</span>
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-semibold text-gray-900">Stripe</h3>
                                            <span className="text-xs text-green-600">Connected</span>
                                        </div>
                                    </div>
                                    <button onClick={() => setStripeEnabled(!stripeEnabled)} className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${stripeEnabled ? 'bg-red-500' : 'bg-gray-300'}`}>
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${stripeEnabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
                                    </button>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <input type="password" placeholder="API Key" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" />
                                    <input type="password" placeholder="Webhook Secret" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" />
                                </div>
                            </div>
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                                            <span className="text-blue-600 font-semibold text-sm">P</span>
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-semibold text-gray-900">PayPal</h3>
                                            <span className="text-xs text-gray-500">Disconnected</span>
                                        </div>
                                    </div>
                                    <button onClick={() => setPaypalEnabled(!paypalEnabled)} className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${paypalEnabled ? 'bg-red-500' : 'bg-gray-300'}`}>
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${paypalEnabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
                                    </button>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <input type="text" placeholder="Client ID" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" />
                                    <input type="password" placeholder="Secret Key" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" />
                                </div>
                            </div>
                            <button className="mt-6 px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">Save Changes</button>
                        </div>
                    </div>
                )}

                {activeTab === 'security' && (
                    <div className="max-w-4xl space-y-6">
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                            <h2 className="text-lg font-semibold text-gray-900 mb-6">Change Password</h2>
                            <div className="space-y-4">
                                <input type="password" placeholder="Current Password" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" />
                                <div className="grid grid-cols-2 gap-4">
                                    <input type="password" placeholder="New Password" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" />
                                    <input type="password" placeholder="Confirm New Password" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" />
                                </div>
                            </div>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-900">Two-Factor Authentication</h3>
                                    <p className="text-xs text-gray-500 mt-1">Add extra security layer to your account</p>
                                </div>
                                <button onClick={() => setTwoFactorEnabled(!twoFactorEnabled)} className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${twoFactorEnabled ? 'bg-red-500' : 'bg-gray-300'}`}>
                                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${twoFactorEnabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
                                </button>
                            </div>
                            {twoFactorEnabled && (
                                <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
                                    <p className="text-sm text-blue-900 font-medium">Scan QR code with your app</p>
                                    <div className="mt-3 bg-white w-32 h-32 rounded-lg"></div>
                                </div>
                            )}
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                            <h3 className="text-sm font-semibold text-gray-900 mb-4">Active Sessions</h3>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-sm">🖥️</div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">Chrome on Windows</p>
                                            <p className="text-xs text-gray-500">San Francisco CA</p>
                                        </div>
                                    </div>
                                    <button className="px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 rounded">Revoke</button>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-sm">📱</div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">Safari on MacOS</p>
                                            <p className="text-xs text-gray-500">New York NY</p>
                                        </div>
                                    </div>
                                    <button className="px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 rounded">Revoke</button>
                                </div>
                            </div>
                            <button className="mt-6 px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">Save Changes</button>
                        </div>
                    </div>
                )}

                {activeTab === 'logs' && (
                    <div className="max-w-6xl">
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                            <div className="p-6 border-b border-gray-200">
                                <h2 className="text-lg font-semibold text-gray-900">System Logs</h2>
                            </div>
                            <table className="w-full">
                                <thead className="bg-gray-50 border-b border-gray-200">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Timestamp</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Event Type</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">IP Address</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {systemLogs.map((log, idx) => (
                                        <tr key={idx} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 text-sm text-gray-900">{log.timestamp}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${log.eventType === 'Login' ? 'bg-green-100 text-green-700' :
                                                        log.eventType === 'Settings' ? 'bg-blue-100 text-blue-700' :
                                                            log.eventType === 'User' ? 'bg-yellow-100 text-yellow-700' :
                                                                log.eventType === 'Security' ? 'bg-red-100 text-red-700' : 'bg-purple-100 text-purple-700'
                                                    }`}>
                                                    {log.eventType}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600">{log.user}</td>
                                            <td className="px-6 py-4 text-sm text-gray-600">{log.description}</td>
                                            <td className="px-6 py-4 text-sm text-gray-600">{log.ip}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            <div className="p-4 border-t border-gray-200 flex items-center justify-between">
                                <p className="text-sm text-gray-600">Showing 1 to 5 of 47 results</p>
                                <div className="flex items-center gap-2">
                                    <button className="px-3 py-1.5 border border-gray-300 rounded text-sm hover:bg-gray-50">Previous</button>
                                    <button className="px-3 py-1.5 bg-red-500 text-white rounded text-sm">1</button>
                                    <button className="px-3 py-1.5 border border-gray-300 rounded text-sm hover:bg-gray-50">2</button>
                                    <button className="px-3 py-1.5 border border-gray-300 rounded text-sm hover:bg-gray-50">3</button>
                                    <button className="px-3 py-1.5 border border-gray-300 rounded text-sm hover:bg-gray-50">Next</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'legal' && (
                    <div className="max-w-4xl">
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                            <div className="p-6 border-b border-gray-200">
                                <h2 className="text-lg font-semibold text-gray-900">Legal Documents</h2>
                            </div>
                            <div className="divide-y divide-gray-200">
                                {legalDocs.map((doc, idx) => (
                                    <div key={idx} className="p-6 flex items-center justify-between hover:bg-gray-50">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                                                <FileText className="w-5 h-5 text-gray-600" />
                                            </div>
                                            <div>
                                                <h3 className="text-sm font-medium text-gray-900">{doc.title}</h3>
                                                <p className="text-xs text-gray-500 mt-0.5">Last updated: {doc.lastUpdated}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <button className="px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 rounded flex items-center gap-1">
                                                <Eye className="w-4 h-4" />View
                                            </button>
                                            <button className="px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 rounded flex items-center gap-1">
                                                <Edit2 className="w-4 h-4" />Edit
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Settings;