import React, { useState } from 'react';
import { Plus, Pencil, Trash2, X, Mail, Phone } from 'lucide-react';
import { useCafe } from '../../context/CafeContext';
import { DAYS_OF_WEEK, SHIFT_TYPES, STAFF_ROLES } from '../../data/seedData';
import { formatCurrency } from '../../utils/formatters';

const EMPTY_STAFF = {
  name: '',
  role: 'Server',
  phone: '',
  email: '',
  hourlyRate: '22',
  status: 'Active',
};

export default function AdminStaff() {
  const {
    staff,
    shifts,
    addStaffMember,
    updateStaffMember,
    deleteStaffMember,
    assignShift,
  } = useCafe();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_STAFF);

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_STAFF);
    setModalOpen(true);
  };

  const openEdit = (member) => {
    setEditingId(member.id);
    setForm({
      name: member.name,
      role: member.role,
      phone: member.phone,
      email: member.email,
      hourlyRate: String(member.hourlyRate),
      status: member.status,
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editingId) {
      updateStaffMember(editingId, form);
    } else {
      addStaffMember(form);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#C86D51] font-semibold">
            Team &amp; Scheduling
          </p>
          <h1 className="font-serif text-3xl font-bold text-[#2C1E16] mt-0.5">
            Staff Directory &amp; Shift Roster
          </h1>
        </div>
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2C1E16] hover:bg-[#C86D51] text-[#FAF6F0] text-sm font-semibold transition-colors self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Staff Member
        </button>
      </div>

      {/* Staff Directory Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {staff.map((member) => (
          <div
            key={member.id}
            className="bg-white rounded-2xl border border-[#4A3525]/10 p-5 shadow-xs space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#2C1E16]">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold text-[#C86D51]">{member.role}</p>
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                  member.status === 'Active'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {member.status}
              </span>
            </div>

            <div className="space-y-1 text-xs text-[#4A3525]/80">
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#4A3525]/50" />
                {member.phone}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#4A3525]/50" />
                {member.email}
              </p>
            </div>

            <div className="pt-3 border-t border-[#4A3525]/10 flex items-center justify-between">
              <span className="text-xs font-semibold text-[#2C1E16]">
                {formatCurrency(member.hourlyRate)}/hr
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => openEdit(member)}
                  className="p-1.5 rounded-lg hover:bg-[#F2EAE0] text-[#4A3525] cursor-pointer"
                  aria-label={`Edit ${member.name}`}
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  onClick={() => deleteStaffMember(member.id)}
                  className="p-1.5 rounded-lg hover:bg-red-50 text-[#C86D51] cursor-pointer"
                  aria-label={`Delete ${member.name}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Weekly Shift Schedule Grid */}
      <div className="bg-white rounded-2xl border border-[#4A3525]/10 p-6 space-y-4 shadow-xs">
        <div>
          <h2 className="font-serif text-xl font-bold text-[#2C1E16]">
            Weekly Shift Roster (Mon–Sun)
          </h2>
          <p className="text-xs text-[#4A3525]/75">
            Assign or reassign team members across Morning, Afternoon, and Evening shifts.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr className="bg-[#F2EAE0]/70 border-b border-[#4A3525]/10 text-xs uppercase tracking-wider text-[#4A3525]">
                <th className="py-3 px-3 font-semibold">Shift</th>
                {DAYS_OF_WEEK.map((day) => (
                  <th key={day} className="py-3 px-3 font-semibold">
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#4A3525]/10 text-xs">
              {SHIFT_TYPES.map((shiftType) => (
                <tr key={shiftType}>
                  <td className="py-3.5 px-3 font-semibold text-[#2C1E16]">
                    {shiftType}
                  </td>
                  {DAYS_OF_WEEK.map((day) => {
                    const assignedId = shifts?.[day]?.[shiftType] || '';
                    return (
                      <td key={day} className="py-2.5 px-2">
                        <select
                          value={assignedId}
                          onChange={(e) => assignShift(day, shiftType, e.target.value)}
                          className="w-full px-2 py-1.5 rounded-lg bg-[#FAF6F0] border border-[#4A3525]/15 text-xs font-medium focus:outline-none focus:border-[#C86D51]"
                        >
                          <option value="">Unassigned</option>
                          {staff.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.name.split(' ')[0]} ({s.role.split(' ')[0]})
                            </option>
                          ))}
                        </select>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Staff Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C1E16]/50 backdrop-blur-xs">
          <div className="bg-[#FAF6F0] rounded-3xl border border-[#4A3525]/15 max-w-md w-full p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold text-[#2C1E16]">
                {editingId ? 'Edit Staff Profile' : 'Add Staff Member'}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-[#4A3525]/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#4A3525]/15 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-1">
                    Role
                  </label>
                  <select
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#4A3525]/15 text-sm"
                  >
                    {STAFF_ROLES.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-1">
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#4A3525]/15 text-sm"
                  >
                    <option value="Active">Active</option>
                    <option value="On Leave">On Leave</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-1">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#4A3525]/15 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-1">
                    Hourly Rate (₹) *
                  </label>
                  <input
                    type="number"
                    min="10"
                    step="0.5"
                    required
                    value={form.hourlyRate}
                    onChange={(e) => setForm({ ...form, hourlyRate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#4A3525]/15 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#4A3525]/15 text-sm"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-[#F2EAE0] text-sm font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#2C1E16] hover:bg-[#C86D51] text-[#FAF6F0] text-sm font-semibold cursor-pointer"
                >
                  {editingId ? 'Save Changes' : 'Add Member'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
