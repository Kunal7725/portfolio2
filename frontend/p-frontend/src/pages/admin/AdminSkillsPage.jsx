import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFetch } from '../../hooks/useFetch';
import { skillService } from '../../services/portfolio';
import { FiPlus, FiEdit2, FiTrash2, FiX, FiCheck } from 'react-icons/fi';

const CATEGORIES = ['frontend', 'backend', 'database', 'devops', 'tools'];

const CATEGORY_COLORS = {
  frontend: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  backend: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  database: 'text-green-400 bg-green-500/10 border-green-500/20',
  devops: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  tools: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
};

const EMPTY_FORM = { name: '', category: 'frontend', proficiency: 80, icon: '', displayOrder: 0 };

function SkillFormModal({ initial, onSave, onClose, saving }) {
  const [form, setForm] = useState(initial ?? EMPTY_FORM);

  const set = (key, val) => setForm((p) => ({ ...p, [key]: val }));

  const inputCls =
    'w-full px-3 py-2.5 text-sm bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50 transition-all';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.2 }}
        className="w-full max-w-md glass rounded-2xl border border-white/10 p-6"
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-semibold text-white">{initial ? 'Edit Skill' : 'Add Skill'}</h3>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
            <FiX size={18} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs text-slate-500 mb-1.5">Skill Name *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              placeholder="e.g. React"
              className={inputCls}
              autoFocus
            />
          </div>

          <div>
            <label className="block text-xs text-slate-500 mb-1.5">Category *</label>
            <select
              value={form.category}
              onChange={(e) => set('category', e.target.value)}
              className={inputCls}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c} className="bg-[#111827] capitalize">
                  {c.charAt(0).toUpperCase() + c.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs text-slate-500 mb-1.5">
              Proficiency — <span className="text-blue-400 font-mono">{form.proficiency}%</span>
            </label>
            <input
              type="range"
              min={0}
              max={100}
              value={form.proficiency}
              onChange={(e) => set('proficiency', Number(e.target.value))}
              className="w-full accent-blue-500"
            />
            <div className="flex justify-between text-xs text-slate-600 mt-1">
              <span>0%</span><span>50%</span><span>100%</span>
            </div>
          </div>

          <div>
            <label className="block text-xs text-slate-500 mb-1.5">Icon Name (optional)</label>
            <input
              type="text"
              value={form.icon}
              onChange={(e) => set('icon', e.target.value)}
              placeholder="e.g. react"
              className={inputCls}
            />
            <p className="text-xs text-slate-600 mt-1">Used for react-icons or custom icon mapping.</p>
          </div>

          <div>
            <label className="block text-xs text-slate-500 mb-1.5">Display Order</label>
            <input
              type="number"
              value={form.displayOrder}
              onChange={(e) => set('displayOrder', Number(e.target.value))}
              className={inputCls}
              min={0}
            />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 text-sm text-slate-400 glass border border-white/10 hover:bg-white/5 rounded-lg transition-all"
          >
            Cancel
          </button>
          <button
            onClick={() => onSave(form)}
            disabled={!form.name.trim() || saving}
            className="flex-1 py-2.5 text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-all flex items-center justify-center gap-2"
          >
            {saving ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <><FiCheck size={15} /> {initial ? 'Save Changes' : 'Add Skill'}</>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

function DeleteConfirm({ skillName, onConfirm, onCancel, deleting }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-sm glass rounded-2xl border border-white/10 p-6 text-center"
      >
        <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-red-500/15 text-red-400">
          <FiTrash2 size={20} />
        </div>
        <h3 className="font-semibold text-white mb-2">Delete Skill</h3>
        <p className="text-sm text-slate-400 mb-6">
          Are you sure you want to delete <span className="text-white font-medium">"{skillName}"</span>? This cannot be undone.
        </p>
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 py-2.5 text-sm text-slate-400 glass border border-white/10 hover:bg-white/5 rounded-lg transition-all">
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={deleting}
            className="flex-1 py-2.5 text-sm font-medium text-white bg-red-500 hover:bg-red-600 disabled:opacity-50 rounded-lg transition-all flex items-center justify-center gap-2"
          >
            {deleting ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Delete'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default function AdminSkillsPage() {
  const { data, loading, error } = useFetch(skillService.getAll);
  const [skills, setSkills] = useState(null);
  const [modal, setModal] = useState(null); // null | { mode: 'add' | 'edit', skill?: {} }
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [toast, setToast] = useState(null);

  const list = skills ?? (Array.isArray(data) ? data : []);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSave = async (form) => {
    setSaving(true);
    try {
      if (modal.mode === 'add') {
        const { data: res } = await skillService.create(form);
        const created = res.data ?? res;
        setSkills([...list, created]);
        showToast(`"${form.name}" added successfully`);
      } else {
        const { data: res } = await skillService.update(modal.skill._id, form);
        const updated = res.data ?? res;
        setSkills(list.map((s) => (s._id === modal.skill._id ? updated : s)));
        showToast(`"${form.name}" updated successfully`);
      }
      setModal(null);
    } catch (err) {
      showToast(err.response?.data?.message || 'Operation failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await skillService.remove(deleteTarget._id);
      setSkills(list.filter((s) => s._id !== deleteTarget._id));
      showToast(`"${deleteTarget.name}" deleted`);
      setDeleteTarget(null);
    } catch (err) {
      showToast(err.response?.data?.message || 'Delete failed', 'error');
    } finally {
      setDeleting(false);
    }
  };

  const filtered = activeCategory === 'all' ? list : list.filter((s) => s.category === activeCategory);

  const grouped = filtered.reduce((acc, s) => {
    const cat = s.category || 'other';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(s);
    return acc;
  }, {});

  return (
    <div className="max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white">Skills</h2>
          <p className="text-slate-500 text-sm mt-0.5">{list.length} skill{list.length !== 1 ? 's' : ''} total</p>
        </div>
        <button
          onClick={() => setModal({ mode: 'add' })}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-xl transition-all duration-200 active:scale-95"
        >
          <FiPlus size={16} /> Add Skill
        </button>
      </div>

      {/* Category filter tabs */}
      <div className="flex gap-2 flex-wrap mb-6">
        {['all', ...CATEGORIES].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg capitalize transition-all duration-200 ${
              activeCategory === cat
                ? 'bg-blue-500 text-white'
                : 'glass border border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            {cat === 'all' ? `All (${list.length})` : `${cat} (${list.filter((s) => s.category === cat).length})`}
          </button>
        ))}
      </div>

      {/* Content */}
      {loading ? (
        <div className="grid md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="glass rounded-xl p-4 animate-pulse space-y-3">
              <div className="h-4 bg-white/5 rounded w-1/2" />
              <div className="h-2 bg-white/5 rounded w-full" />
              <div className="h-2 bg-white/5 rounded w-3/4" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="glass rounded-xl p-8 text-center">
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      ) : list.length === 0 ? (
        <div className="glass rounded-xl p-12 text-center">
          <p className="text-slate-500 text-sm mb-4">No skills added yet.</p>
          <button
            onClick={() => setModal({ mode: 'add' })}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-lg transition-all"
          >
            <FiPlus size={15} /> Add your first skill
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(grouped).map(([category, items]) => (
            <div key={category}>
              <span className={`inline-block text-xs font-semibold uppercase tracking-widest mb-3 px-2 py-0.5 rounded-full border ${CATEGORY_COLORS[category] ?? 'text-slate-400 bg-white/5 border-white/10'}`}>
                {category}
              </span>
              <div className="grid md:grid-cols-2 gap-3">
                {items.map((skill) => (
                  <motion.div
                    key={skill._id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="glass rounded-xl p-4 flex items-center gap-4 group hover:bg-white/[0.07] transition-all duration-200"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm font-medium text-white truncate">{skill.name}</span>
                        {skill.icon && (
                          <span className="text-xs font-mono text-slate-600">{skill.icon}</span>
                        )}
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.proficiency ?? 70}%` }}
                            transition={{ duration: 0.6, ease: 'easeOut' }}
                            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                          />
                        </div>
                        <span className="text-xs font-mono text-slate-500 w-8 text-right flex-shrink-0">
                          {skill.proficiency ?? 70}%
                        </span>
                      </div>
                    </div>

                    {/* Actions — visible on hover */}
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-shrink-0">
                      <button
                        onClick={() => setModal({ mode: 'edit', skill })}
                        className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                        title="Edit"
                      >
                        <FiEdit2 size={14} />
                      </button>
                      <button
                        onClick={() => setDeleteTarget(skill)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
                        title="Delete"
                      >
                        <FiTrash2 size={14} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modals */}
      <AnimatePresence>
        {modal && (
          <SkillFormModal
            key="form-modal"
            initial={modal.skill ? { ...modal.skill } : undefined}
            onSave={handleSave}
            onClose={() => setModal(null)}
            saving={saving}
          />
        )}
        {deleteTarget && (
          <DeleteConfirm
            key="delete-modal"
            skillName={deleteTarget.name}
            onConfirm={handleDelete}
            onCancel={() => setDeleteTarget(null)}
            deleting={deleting}
          />
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl text-sm font-medium shadow-lg ${
              toast.type === 'error'
                ? 'bg-red-500/90 text-white'
                : 'bg-green-500/90 text-white'
            }`}
          >
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
