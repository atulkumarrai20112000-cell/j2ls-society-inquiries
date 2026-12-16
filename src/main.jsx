import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpDown, Bell, Building2, CalendarDays, ChartNoAxesColumn, Check,
  ChevronDown, ChevronLeft, ChevronRight, CircleCheck, Clock3, Eye, FileText,
  LayoutDashboard, Menu, MoreVertical, Pencil, Plus, Search, Settings, Users, X,
} from 'lucide-react';
import { cities, inquiries as initialInquiries, statuses } from './data.js';
import './styles.css';

const PAGE_SIZE = 10;
const STORAGE_KEY = 'j2ls-society-inquiries-v2';


function loadInquiries() {
  try {
    const savedInquiries = localStorage.getItem(STORAGE_KEY);
    return savedInquiries ? JSON.parse(savedInquiries) : initialInquiries;
  } catch {
    return initialInquiries;
  }
}

// Reusable summary card used at the top of the screen.
function SummaryCard({ icon: Icon, label, value, tone = 'blue' }) {
  return (
    <article className={`stat ${tone}-bg`}>
      <div className={`stat-icon ${tone}`}><Icon /></div>
      <div><small>{label}</small><strong>{value}</strong></div>
    </article>
  );
}

// The sidebar matches the navigation shown in the reference screen.
function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark"><Building2 size={39} /><span><Check size={15} /></span></div>
        <div><strong>J2LS</strong><small>My Society. Our Community.</small></div>
      </div>
      <nav>
        <a><LayoutDashboard />Dashboard</a>
        <a className="active"><FileText />Society Inquiries</a>
        <a><Building2 />Societies</a>
        <a><Users />Users</a>
        <a><ChartNoAxesColumn />Reports</a>
        <a><Settings />Settings</a>
      </nav>
      <div className="sidebar-bottom">
        <div className="city-art"><i /><i /><i /><i /><i /></div>
        <p>Better Societies.<br />Brighter Communities.</p>
      </div>
    </aside>
  );
}

// A small modal form lets the user add a record to the local mock data.
function InquiryForm({ onClose, onSave }) {
  const [form, setForm] = useState({
    society: '', city: '', contact: '', phone: '', email: '',
    designation: '', flats: '', status: 'Pending',
  });

  function updateField(event) {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
  }

  function submitForm(event) {
    event.preventDefault();
    onSave({
      ...form,
      id: Date.now(),
      flats: Number(form.flats),
      submitted: new Date().toISOString().slice(0, 10),
    });
  }

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="form-title" onMouseDown={event => event.stopPropagation()}>
        <div className="modal-heading"><div><h2 id="form-title">New Inquiry</h2><p>Add society contact details to the inquiry list.</p></div><button className="icon-btn" onClick={onClose} aria-label="Close"><X /></button></div>
        <form onSubmit={submitForm}>
          <div className="form-grid">
            <label>Society Name<input name="society" value={form.society} onChange={updateField} required placeholder="e.g. Green Valley Residency" /></label>
            <label>City<input name="city" value={form.city} onChange={updateField} required placeholder="City" /></label>
            <label>Contact Name<input name="contact" value={form.contact} onChange={updateField} required placeholder="Full name" /></label>
            <label>Phone Number<input name="phone" value={form.phone} onChange={updateField} required placeholder="Phone number" /></label>
            <label>Email Address<input name="email" type="email" value={form.email} onChange={updateField} required placeholder="name@example.com" /></label>
            <label>Designation<input name="designation" value={form.designation} onChange={updateField} required placeholder="e.g. Secretary" /></label>
            <label>Number of Flats<input name="flats" type="number" min="1" value={form.flats} onChange={updateField} required placeholder="250" /></label>
            <label>Status<select name="status" value={form.status} onChange={updateField}>{statuses.map(item => <option key={item}>{item}</option>)}</select></label>
          </div>
          <div className="modal-actions"><button type="button" className="secondary" onClick={onClose}>Cancel</button><button type="submit" className="primary"><Plus size={17} />Add Inquiry</button></div>
        </form>
      </section>
    </div>
  );
}

// Main screen state and table behavior live here.
function App() {
  const [records, setRecords] = useState(loadInquiries);
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('');
  const [status, setStatus] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [sort, setSort] = useState({ key: 'id', ascending: true });
  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [notice, setNotice] = useState('');

  // Save changes in this browser so added inquiries survive a refresh.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  }, [records]);

  // Keep the summary counts connected to the same data shown in the table.
  const countStatus = name => records.filter(item => item.status === name).length;

  // Apply text, city, status, and date filters, then sort the matching rows.
  const visibleRecords = useMemo(() => {
    const searchText = query.trim().toLowerCase();
    const matches = records.filter(item => {
      const searchableValues = [item.society, item.city, item.contact, item.phone, item.email, item.designation];
      const matchesText = !searchText || searchableValues.some(value => value.toLowerCase().includes(searchText));
      const matchesCity = !city || item.city === city;
      const matchesStatus = !status || item.status === status;
      const matchesStartDate = !dateFrom || item.submitted >= dateFrom;
      const matchesEndDate = !dateTo || item.submitted <= dateTo;
      return matchesText && matchesCity && matchesStatus && matchesStartDate && matchesEndDate;
    });

    return matches.sort((first, second) => {
      const left = first[sort.key];
      const right = second[sort.key];
      const comparison = typeof left === 'number'
        ? left - right
        : String(left).localeCompare(String(right));
      return sort.ascending ? comparison : -comparison;
    });
  }, [records, query, city, status, dateFrom, dateTo, sort]);

  const pageCount = Math.max(1, Math.ceil(visibleRecords.length / PAGE_SIZE));
  const firstIndex = (page - 1) * PAGE_SIZE;
  const pageRecords = visibleRecords.slice(firstIndex, firstIndex + PAGE_SIZE);

  function updateFilter(setter, value) {
    setter(value);
    setPage(1);
  }

  function showNotice(message) {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 2800);
  }

  function sortBy(key) {
    setSort(current => ({ key, ascending: current.key === key ? !current.ascending : true }));
  }

  function addInquiry(inquiry) {
    setRecords(current => [inquiry, ...current]);
    setShowForm(false);
    setPage(1);
    showNotice('Inquiry added to the list.');
  }

  function formatDate(value) {
    return new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
      .format(new Date(`${value}T00:00:00`));
  }

  const sortableColumns = [
    ['id', 'Inquiry ID'], ['society', 'Society Name'], ['city', 'City'],
    ['contact', 'Contact Name'], ['phone', 'Phone Number'], ['email', 'Email ID'],
    ['designation', 'Designation'], ['flats', 'No. of Flats'],
    ['submitted', 'Submitted On'], ['status', 'Status'],
  ];

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-area">
        <header className="topbar">
          <button className="icon-btn menu" aria-label="Toggle navigation"><Menu /></button>
          <label className="global-search"><Search /><input value={query} onChange={event => updateFilter(setQuery, event.target.value)} placeholder="Search anything..." /></label>
          <div className="top-actions"><button className="bell icon-btn" aria-label="Notifications"><Bell /><b>3</b></button><div className="avatar">JA</div><strong>J2LS Admin</strong><ChevronDown size={16} /></div>
        </header>

        <section className="content">
          <div className="heading">
            <div><h1>Society Inquiries</h1><p>View and manage inquiries submitted by society admins.</p></div>
            <button className="primary" onClick={() => setShowForm(true)}><Plus />New Inquiry</button>
          </div>

          <div className="stats">
            <SummaryCard icon={FileText} label="Total Inquiries" value={records.length} />
            <SummaryCard icon={Clock3} label="Pending" value={countStatus('Pending')} tone="green" />
            <SummaryCard icon={Users} label="Contacted" value={countStatus('Contacted')} tone="amber" />
            <SummaryCard icon={CircleCheck} label="Converted" value={countStatus('Converted')} />
            <SummaryCard icon={X} label="Closed" value={countStatus('Closed')} tone="red" />
          </div>

          <section className="table-card">
            <div className="filters">
              <label className="search-field"><Search /><input value={query} onChange={event => updateFilter(setQuery, event.target.value)} placeholder="Search by society name, contact name, city..." />{query && <button onClick={() => updateFilter(setQuery, '')} aria-label="Clear search"><X size={16} /></button>}</label>
              <select value={city} onChange={event => updateFilter(setCity, event.target.value)}><option value="">All Cities</option>{cities.map(item => <option key={item}>{item}</option>)}</select>
              <select value={status} onChange={event => updateFilter(setStatus, event.target.value)}><option value="">All Status</option>{statuses.map(item => <option key={item}>{item}</option>)}</select>
              <label className="date-field"><CalendarDays /><input type="date" aria-label="Submitted from" value={dateFrom} onChange={event => updateFilter(setDateFrom, event.target.value)} /><input type="date" aria-label="Submitted to" value={dateTo} onChange={event => updateFilter(setDateTo, event.target.value)} /></label>
            </div>

            <div className="table-wrap"><table>
              <thead><tr>{sortableColumns.map(([key, label]) => <th key={key} onClick={() => sortBy(key)}>{label}<ArrowUpDown size={12} /></th>)}<th>Actions</th></tr></thead>
              <tbody>
                {pageRecords.map((item, index) => <tr key={item.id}>
                  <td>{firstIndex + index + 1}</td><td className="society-cell">{item.society}</td><td>{item.city}</td><td>{item.contact}</td><td>{item.phone}</td>
                  <td><a className="email" href={`mailto:${item.email}`}>{item.email}</a></td><td>{item.designation}</td><td>{item.flats}</td><td>{formatDate(item.submitted)}</td>
                  <td><span className={`badge ${item.status.toLowerCase().replaceAll(' ', '-')}`}>{item.status}</span></td>
                  <td><div className="row-actions"><button title="View inquiry" onClick={() => showNotice(`${item.society} · ${item.contact} · ${item.phone}`)}><Eye /></button><button title="Edit inquiry" onClick={() => showNotice(`Edit ${item.society} from the inquiry form.`)}><Pencil /></button><button title="More actions" onClick={() => showNotice(`More actions for ${item.society}`)}><MoreVertical /></button></div></td>
                </tr>)}
                {pageRecords.length === 0 && <tr><td colSpan="11" className="empty">No inquiries match these filters.</td></tr>}
              </tbody>
            </table></div>

            <footer><span>Showing {visibleRecords.length ? firstIndex + 1 : 0} to {Math.min(firstIndex + PAGE_SIZE, visibleRecords.length)} of {visibleRecords.length} inquiries</span>
              <div className="pagination"><button onClick={() => setPage(value => Math.max(1, value - 1))} disabled={page === 1}><ChevronLeft /></button>{Array.from({ length: pageCount }, (_, index) => index + 1).map(number => <button key={number} className={number === page ? 'current' : ''} onClick={() => setPage(number)}>{number}</button>)}<button onClick={() => setPage(value => Math.min(pageCount, value + 1))} disabled={page === pageCount}><ChevronRight /></button></div>
            </footer>
          </section>
        </section>
      </main>

      {showForm && <InquiryForm onClose={() => setShowForm(false)} onSave={addInquiry} />}
      {notice && <div className="toast"><Check />{notice}<button onClick={() => setNotice('')} aria-label="Dismiss"><X /></button></div>}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
