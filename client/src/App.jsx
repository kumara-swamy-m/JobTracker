import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import FilterBar from './components/FilterBar';
import ApplicationList from './components/ApplicationList';
import ApplicationForm from './components/ApplicationForm';
import ConfirmDialog from './components/ConfirmDialog';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';
import {
  createApplication,
  deleteApplication,
  fetchApplications,
  fetchApplicationStats,
  updateApplication,
} from './services/api';

const DEFAULT_STATS = {
  total: 0,
  Applied: 0,
  Interview: 0,
  Offer: 0,
  Rejected: 0,
};

export default function App() {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(DEFAULT_STATS);

  const [statusFilter, setStatusFilter] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sortBy, setSortBy] = useState('-appliedDate');

  const [loading, setLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);
  const [error, setError] = useState('');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Debounce search input to avoid firing a request on every keystroke
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput);
    }, 250);

    return () => clearTimeout(timer);
  }, [searchInput]);

  const loadStats = useCallback(async () => {
    setStatsLoading(true);
    try {
      const data = await fetchApplicationStats();
      setStats(data || DEFAULT_STATS);
    } catch (err) {
      setError(err.message || 'Failed to load application statistics.');
    } finally {
      setStatsLoading(false);
    }
  }, []);

  const loadApplications = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchApplications({
        status: statusFilter,
        search: debouncedSearch,
        sort: sortBy,
      });
      setApplications(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Failed to load applications.');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, debouncedSearch, sortBy]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  const handleOpenCreate = () => {
    setEditingApplication(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (application) => {
    setEditingApplication(application);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    if (submitting) return;
    setIsFormOpen(false);
    setEditingApplication(null);
  };

  const handleFormSubmit = async (payload) => {
    setSubmitting(true);
    try {
      if (editingApplication?._id) {
        await updateApplication(editingApplication._id, payload);
      } else {
        await createApplication(payload);
      }
      setIsFormOpen(false);
      setEditingApplication(null);
      await Promise.all([loadApplications(), loadStats()]);
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget?._id) return;
    setDeleting(true);
    setError('');
    try {
      await deleteApplication(deleteTarget._id);
      setDeleteTarget(null);
      await Promise.all([loadApplications(), loadStats()]);
    } catch (err) {
      setError(err.message || 'Failed to delete application.');
    } finally {
      setDeleting(false);
    }
  };

  const handleClearFilters = () => {
    setStatusFilter('');
    setSearchInput('');
    setDebouncedSearch('');
    setSortBy('-appliedDate');
  };

  const hasFilters = Boolean(statusFilter || debouncedSearch.trim());

  return (
    <div className="app-shell">
      <Navbar onAddClick={handleOpenCreate} />

      <main className="container main-content">
        <Dashboard
          stats={stats}
          activeStatus={statusFilter}
          onSelectStatus={setStatusFilter}
          loading={statsLoading}
        />

        <FilterBar
          status={statusFilter}
          search={searchInput}
          sort={sortBy}
          onStatusChange={setStatusFilter}
          onSearchChange={setSearchInput}
          onSortChange={setSortBy}
          onClearFilters={handleClearFilters}
          resultCount={applications.length}
        />

        <ErrorMessage
          message={error}
          onRetry={() => {
            loadApplications();
            loadStats();
          }}
          onDismiss={() => setError('')}
        />

        {loading ? (
          <Loader />
        ) : (
          <ApplicationList
            applications={applications}
            hasFilters={hasFilters}
            onEdit={handleOpenEdit}
            onDelete={setDeleteTarget}
            onAddClick={handleOpenCreate}
            onClearFilters={handleClearFilters}
          />
        )}
      </main>

      <ApplicationForm
        isOpen={isFormOpen}
        initialData={editingApplication}
        onClose={handleCloseForm}
        onSubmit={handleFormSubmit}
        submitting={submitting}
      />

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete Application"
        message={
          deleteTarget
            ? `Are you sure you want to remove your application for ${deleteTarget.role} at ${deleteTarget.company}? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete Application"
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          if (!deleting) setDeleteTarget(null);
        }}
        loading={deleting}
      />
    </div>
  );
}
