import React, { useState } from 'react';
import { 
  Inbox, 
  Search, 
  Filter, 
  Download, 
  FileText, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  Building2, 
  CheckCircle2, 
  Clock, 
  Trash2, 
  ExternalLink,
  ShieldCheck,
  UserCheck,
  Sparkles,
  RefreshCw
} from 'lucide-react';
import { useEstimateStore, formatCurrency, formatNumber } from '../store/useEstimateStore';

export function AdminLeadsPage({ setRoute }) {
  const { leads, updateLeadStatus, deleteLead, currentUser } = useEstimateStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedLead, setSelectedLead] = useState(null);

  const filteredLeads = leads.filter(l => {
    const matchesSearch = 
      l.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.phone.includes(searchTerm) ||
      l.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.projectTitle.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || l.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalInquiriesValue = leads.reduce((sum, l) => sum + (Number(l.estimatedBudget) || 0), 0);

  return (
    <div className="space-y-8 animate-fadeIn pb-16 text-left">
      
      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-black uppercase tracking-wider border border-blue-200">
              Admin Portal
            </span>
            <h1 className="text-2xl font-black text-slate-900">Customer Requirements & Inquiries Inbox</h1>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Logged in as <strong>{currentUser?.name || 'Platform Owner (admin@buildiqo.ai)'}</strong>. Live customer leads received after PDF report downloads.
          </p>
        </div>

        <div className="flex items-center space-x-3 shrink-0">
          <div className="bg-blue-50 px-4 py-2 rounded-2xl border border-blue-200 text-right">
            <span className="text-[10px] text-blue-700 font-bold uppercase tracking-wider block">Total Pipeline Value</span>
            <span className="text-base font-black text-slate-900">{formatCurrency(totalInquiriesValue)}</span>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Customer Inquiries</span>
          <span className="text-2xl font-black text-slate-900 mt-1 block">{leads.length}</span>
          <span className="text-[10px] text-blue-700 font-semibold">100% PDF Download Captured</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">New Unread Leads</span>
          <span className="text-2xl font-black text-amber-600 mt-1 block">
            {leads.filter(l => l.status === 'New Inquiry').length}
          </span>
          <span className="text-[10px] text-slate-500">Requires follow-up</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Contacted & Quotes Sent</span>
          <span className="text-2xl font-black text-blue-700 mt-1 block">
            {leads.filter(l => l.status === 'Contacted' || l.status === 'Quote Sent').length}
          </span>
          <span className="text-[10px] text-slate-500">In tender negotiations</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Average Project Budget</span>
          <span className="text-2xl font-black text-green-700 mt-1 block">
            {leads.length > 0 ? formatCurrency(Math.round(totalInquiriesValue / leads.length)) : '₹0'}
          </span>
          <span className="text-[10px] text-slate-500">Residential Turnkey</span>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        
        {/* Search Bar */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by customer, phone, city, or project..."
            className="w-full pl-9 pr-3.5 py-2 text-xs font-bold text-slate-900 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
          />
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center space-x-1.5 overflow-x-auto w-full sm:w-auto">
          {['all', 'New Inquiry', 'Contacted', 'Quote Sent', 'Contract Signed'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                statusFilter === st
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {st === 'all' ? 'All Inquiries' : st}
            </button>
          ))}
        </div>

      </div>

      {/* Leads Table Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-extrabold border-b border-slate-200 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-4 px-5">Customer & Contact</th>
                <th className="py-4 px-5">Project & Location</th>
                <th className="py-4 px-5 text-right">Built-Up Area</th>
                <th className="py-4 px-5 text-right">Estimated Budget</th>
                <th className="py-4 px-5">Status</th>
                <th className="py-4 px-5 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-50/60 transition-colors">
                  
                  {/* Customer Info */}
                  <td className="py-4 px-5">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-800 font-black text-xs flex items-center justify-center shrink-0">
                        {lead.customerName.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <span className="font-extrabold text-slate-900 block text-xs">{lead.customerName}</span>
                        <div className="flex items-center space-x-2 text-[11px] text-slate-500 mt-0.5">
                          <span className="flex items-center space-x-1">
                            <Mail className="w-3 h-3 text-slate-400" />
                            <span>{lead.email}</span>
                          </span>
                          <span>•</span>
                          <span className="flex items-center space-x-1">
                            <Phone className="w-3 h-3 text-slate-400" />
                            <span>{lead.phone}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Project Info */}
                  <td className="py-4 px-5">
                    <span className="font-extrabold text-slate-900 block">{lead.projectTitle}</span>
                    <span className="text-[11px] text-slate-500 block">
                      {lead.city} • {lead.plotDimensions}
                    </span>
                  </td>

                  {/* BUA */}
                  <td className="py-4 px-5 text-right font-extrabold text-slate-800">
                    {formatNumber(lead.builtupArea)} sq.ft
                    <span className="text-[10px] text-slate-400 block font-normal">{lead.tier}</span>
                  </td>

                  {/* Budget */}
                  <td className="py-4 px-5 text-right font-black text-slate-900 text-sm">
                    {formatCurrency(lead.estimatedBudget)}
                  </td>

                  {/* Status Dropdown */}
                  <td className="py-4 px-5">
                    <select
                      value={lead.status}
                      onChange={(e) => updateLeadStatus(lead.id, e.target.value)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-black border focus:outline-none cursor-pointer ${
                        lead.status === 'New Inquiry'
                          ? 'bg-amber-50 text-amber-900 border-amber-300'
                          : lead.status === 'Contacted'
                          ? 'bg-blue-50 text-blue-900 border-blue-300'
                          : lead.status === 'Quote Sent'
                          ? 'bg-purple-50 text-purple-900 border-purple-300'
                          : 'bg-green-50 text-green-900 border-green-300'
                      }`}
                    >
                      <option value="New Inquiry">New Inquiry</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Quote Sent">Quote Sent</option>
                      <option value="Contract Signed">Contract Signed</option>
                    </select>
                  </td>

                  {/* Action */}
                  <td className="py-4 px-5 text-center">
                    <div className="flex items-center justify-center space-x-1.5">
                      <button
                        onClick={() => setSelectedLead(lead)}
                        className="px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700"
                        title="View details"
                      >
                        Details
                      </button>
                      <button
                        onClick={() => deleteLead(lead.id)}
                        className="p-1 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                        title="Delete lead"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>

          {filteredLeads.length === 0 && (
            <div className="p-12 text-center text-slate-500 space-y-2">
              <Inbox className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="text-xs font-semibold">No customer requirements found matching your search.</p>
            </div>
          )}
        </div>
      </div>

      {/* Customer Requirement Detail Modal */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full border border-slate-200 shadow-2xl space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-blue-600">
                  Lead Ref: #{selectedLead.id}
                </span>
                <h3 className="text-lg font-black text-slate-900">{selectedLead.customerName}</h3>
              </div>
              <button
                onClick={() => setSelectedLead(null)}
                className="text-slate-400 hover:text-slate-700 font-bold p-1"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Contact Email</span>
                <p className="font-extrabold text-slate-900">{selectedLead.email}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Phone Number</span>
                <p className="font-extrabold text-slate-900">{selectedLead.phone}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Project Title</span>
                <p className="font-extrabold text-slate-900">{selectedLead.projectTitle}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Estimated Budget</span>
                <p className="font-black text-blue-700 text-sm">{formatCurrency(selectedLead.estimatedBudget)}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Plot & Location</span>
                <p className="font-extrabold text-slate-900">{selectedLead.city}</p>
                <p className="text-[11px] text-slate-500">{selectedLead.plotDimensions}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Built-Up Area</span>
                <p className="font-extrabold text-slate-900">{formatNumber(selectedLead.builtupArea)} sq.ft</p>
                <p className="text-[11px] text-slate-500">{selectedLead.tier}</p>
              </div>
            </div>

            <div className="p-3.5 bg-blue-50/70 rounded-xl border border-blue-200 text-xs space-y-1">
              <span className="text-[10px] font-bold text-blue-900 uppercase">Inquiry Notes</span>
              <p className="text-slate-700 leading-relaxed font-medium">{selectedLead.notes}</p>
            </div>

            <div className="pt-2 flex justify-end space-x-2">
              <a
                href={`tel:${selectedLead.phone}`}
                className="px-4 py-2.5 rounded-xl text-xs font-bold bg-green-600 hover:bg-green-700 text-white flex items-center space-x-1.5 shadow-sm"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Customer</span>
              </a>
              <a
                href={`mailto:${selectedLead.email}?subject=Buildiqo.ai Quotation for ${encodeURIComponent(selectedLead.projectTitle)}`}
                className="px-4 py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white flex items-center space-x-1.5 shadow-sm"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send Quotation Email</span>
              </a>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}