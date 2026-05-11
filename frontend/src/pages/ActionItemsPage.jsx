import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckSquare, CheckCircle2, AlertCircle, Clock, 
  Search, Calendar, Trash2, Loader2, X 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AppLayout from '../components/layout/AppLayout';
import meetingService from '../services/meetingService';

export default function ActionItemsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterPriority, setFilterPriority] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterOwner, setFilterOwner] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newItem, setNewItem] = useState({
    task: '',
    owner: '',
    deadline: new Date().toISOString().split('T')[0],
    priority: 'Medium'
  });

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const data = await meetingService.getActionItems();
        const mappedData = data.map(item => ({
          id: item.id,
          task: item.task,
          owner: item.owner || 'Unassigned',
          deadline: item.deadline,
          priority: item.priority || 'Medium',
          confidence: item.confidence,
          status: item.status || 'todo',
          meeting: item.meeting_name || 'Untitled',
          meetingId: item.meeting
        }));
        setItems(mappedData);
      } catch (err) {
        console.error("Failed to fetch items:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  const uniqueOwners = [...new Set(items.map(i => i.owner))];

  const handleAddItem = () => {
    setIsModalOpen(true);
  };

  const confirmAddItem = () => {
    if (!newItem.task.trim()) return;
    
    const item = {
      id: Date.now().toString(),
      ...newItem,
      confidence: 1.0,
      status: 'todo',
      meeting: 'Manual Entry',
      meetingId: 'manual'
    };
    setItems([item, ...items]);
    setIsModalOpen(false);
    setNewItem({
      task: '',
      owner: '',
      deadline: new Date().toISOString().split('T')[0],
      priority: 'Medium'
    });
  };

  const filteredItems = items.filter(item => {
    if (search && !item.task.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterPriority !== 'All' && item.priority !== filterPriority) return false;
    if (filterStatus !== 'All') {
      if (filterStatus === 'To Do' && item.status !== 'todo') return false;
      if (filterStatus === 'In Progress' && item.status !== 'in_progress') return false;
      if (filterStatus === 'Done' && item.status !== 'done') return false;
    }
    if (filterOwner !== 'All' && item.owner !== filterOwner) return false;
    return true;
  });

  const getPriorityClasses = (priority) => {
    switch(priority) {
      case 'High': return 'bg-[#FF647C]/10 text-[#FF647C] border-[#FF647C]/30';
      case 'Medium': return 'bg-[#FFB84D]/10 text-[#FFB84D] border-[#FFB84D]/30';
      case 'Low': return 'bg-[#00D68F]/10 text-[#00D68F] border-[#00D68F]/30';
      default: return 'bg-white/10 text-white border-white/30';
    }
  };

  const getStatusLabel = (status) => {
    switch(status) {
      case 'todo': return 'To Do';
      case 'in_progress': return 'In Progress';
      case 'done': return 'Done';
      default: return status;
    }
  };

  return (
    <AppLayout>
      {loading ? (
        <div className="flex flex-col items-center justify-center py-40">
          <Loader2 className="w-12 h-12 text-[#7C5CFF] animate-spin mb-4" />
          <p className="text-[#5C6A82] font-medium">Syncing Action Items...</p>
        </div>
      ) : (
        <>
          {/* HEADER ROW */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 style={{ fontFamily: 'DM Sans, sans-serif' }} className="text-3xl font-bold text-white mb-1">
            Action Items
          </h1>
          <p className="text-[#5C6A82] text-sm">All tasks extracted across every meeting intelligence report.</p>
        </div>
        <button onClick={handleAddItem} className="bg-[#7C5CFF] hover:brightness-110 text-white px-6 py-2 rounded-full font-medium transition-all shadow-glow-sm self-start md:self-auto shrink-0">
          + Add Item
        </button>
      </div>

      {/* STAT CARDS ROW */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-[#1B2333] border border-[rgba(255,255,255,0.06)] rounded-[20px] p-5">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-full bg-[#7C5CFF]/10 flex items-center justify-center shrink-0">
              <CheckSquare className="w-5 h-5 text-[#7C5CFF]" />
            </div>
            <div>
              <p style={{ fontFamily: 'DM Sans, sans-serif' }} className="text-[28px] font-bold text-white leading-none">{items.length}</p>
              <p className="text-[#5C6A82] text-xs mt-1">Total Items</p>
            </div>
          </div>
        </div>
        <div className="bg-[#1B2333] border border-[rgba(255,255,255,0.06)] rounded-[20px] p-5">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-full bg-[#00D68F]/10 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5 text-[#00D68F]" />
            </div>
            <div>
              <p style={{ fontFamily: 'DM Sans, sans-serif' }} className="text-[28px] font-bold text-white leading-none">
                {items.filter(i => i.status === 'done').length}
              </p>
              <p className="text-[#5C6A82] text-xs mt-1">Completed</p>
            </div>
          </div>
        </div>
        <div className="bg-[#1B2333] border border-[rgba(255,255,255,0.06)] rounded-[20px] p-5">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-full bg-[#FFB84D]/10 flex items-center justify-center shrink-0">
              <AlertCircle className="w-5 h-5 text-[#FFB84D]" />
            </div>
            <div>
              <p style={{ fontFamily: 'DM Sans, sans-serif' }} className="text-[28px] font-bold text-white leading-none">
                {items.filter(i => i.status === 'in_progress').length}
              </p>
              <p className="text-[#5C6A82] text-xs mt-1">In Progress</p>
            </div>
          </div>
        </div>
        <div className="bg-[#1B2333] border border-[rgba(255,255,255,0.06)] rounded-[20px] p-5">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-full bg-[#FF647C]/10 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-[#FF647C]" />
            </div>
            <div>
              <p style={{ fontFamily: 'DM Sans, sans-serif' }} className="text-[28px] font-bold text-white leading-none">
                {items.filter(i => i.status === 'todo').length}
              </p>
              <p className="text-[#5C6A82] text-xs mt-1">To Do</p>
            </div>
          </div>
        </div>
      </div>

      {/* FILTER ROW */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5C6A82]" />
          <input 
            type="text" 
            placeholder="Search action items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#1B2333] border border-[rgba(255,255,255,0.08)] rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-[#A8B3CF] focus:outline-none focus:border-[#7C5CFF]/50 transition-colors"
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <select 
            value={filterPriority} 
            onChange={(e) => setFilterPriority(e.target.value)}
            className="bg-[#1B2333] border border-[rgba(255,255,255,0.08)] rounded-lg px-3 py-2 text-sm text-[#A8B3CF] focus:outline-none focus:border-[#7C5CFF]/50"
          >
            <option value="All">Priority: All</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
          <select 
            value={filterStatus} 
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-[#1B2333] border border-[rgba(255,255,255,0.08)] rounded-lg px-3 py-2 text-sm text-[#A8B3CF] focus:outline-none focus:border-[#7C5CFF]/50"
          >
            <option value="All">Status: All</option>
            <option value="To Do">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>
          <select 
            value={filterOwner} 
            onChange={(e) => setFilterOwner(e.target.value)}
            className="bg-[#1B2333] border border-[rgba(255,255,255,0.08)] rounded-lg px-3 py-2 text-sm text-[#A8B3CF] focus:outline-none focus:border-[#7C5CFF]/50"
          >
            <option value="All">Owner: All</option>
            {uniqueOwners.map(owner => (
              <option key={owner} value={owner}>{owner}</option>
            ))}
          </select>
          <span className="text-[#5C6A82] text-xs ml-2 whitespace-nowrap">
            {filteredItems.length} of {items.length} items
          </span>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-[#1B2333] border border-[rgba(255,255,255,0.06)] rounded-3xl overflow-x-auto">
        <div className="min-w-[900px]">
          {/* Header Row */}
          <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr_40px] gap-4 px-5 py-3 bg-[rgba(255,255,255,0.03)] border-b border-[rgba(255,255,255,0.06)] text-[10px] uppercase font-semibold tracking-widest text-[#5C6A82]">
            <div>Task</div>
            <div>Meeting</div>
            <div>Owner</div>
            <div>Deadline</div>
            <div>Priority</div>
            <div>Status</div>
            <div></div>
          </div>
          
          {/* Data Rows */}
          {filteredItems.length > 0 ? (
            filteredItems.map(item => (
              <div key={item.id} className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr_40px] gap-4 px-5 py-4 border-b border-[rgba(255,255,255,0.04)] hover:bg-[rgba(255,255,255,0.02)] transition-colors items-center group">
                <div className={`text-sm font-medium text-white truncate pr-4 ${item.status === 'done' ? 'line-through opacity-60' : ''}`}>
                  {item.task}
                </div>
                <div className="truncate">
                  <Link to={`/results/${item.meetingId}`} className="text-xs text-[#7C5CFF] hover:underline truncate">
                    {item.meeting}
                  </Link>
                </div>
                <div className="flex items-center gap-2 truncate">
                  <div className="w-6 h-6 rounded-full bg-[#7C5CFF]/30 text-[#7C5CFF] flex items-center justify-center text-xs font-bold shrink-0">
                    {item.owner.substring(0, 2).toUpperCase()}
                  </div>
                  <span className="text-xs text-[#A8B3CF] truncate">{item.owner}</span>
                </div>
                <div className="flex items-center gap-2 text-[#A8B3CF]">
                  <Calendar className="w-3 h-3 shrink-0" />
                  <span className="text-xs truncate">
                    {new Date(item.deadline).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                  </span>
                </div>
                <div>
                  <span className={`px-2.5 py-1 rounded-md text-[10px] font-semibold uppercase border ${getPriorityClasses(item.priority)}`}>
                    {item.priority}
                  </span>
                </div>
                <div>
                  <select 
                    value={item.status}
                    onChange={(e) => {
                      setItems(items.map(i => i.id === item.id ? {...i, status: e.target.value} : i));
                    }}
                    className={`text-xs px-3 py-1.5 rounded-full border outline-none appearance-none cursor-pointer ${
                      item.status === 'done' ? 'bg-[#00D68F]/10 text-[#00D68F] border-[#00D68F]/30' :
                      item.status === 'in_progress' ? 'bg-[#FFB84D]/10 text-[#FFB84D] border-[#FFB84D]/30' :
                      'bg-[rgba(255,255,255,0.05)] text-white border-[rgba(255,255,255,0.1)]'
                    }`}
                  >
                    <option value="todo" className="bg-[#1B2333] text-white">To Do</option>
                    <option value="in_progress" className="bg-[#1B2333] text-white">In Progress</option>
                    <option value="done" className="bg-[#1B2333] text-white">Done</option>
                  </select>
                </div>
                <div className="flex items-center justify-center">
                  <button 
                    onClick={() => setItems(items.filter(i => i.id !== item.id))}
                    className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-[#FF647C]/10 hover:text-[#FF647C] text-[#5C6A82] rounded-md transition-all"
                  >
                    <Trash2 className="w-[14px] h-[14px]" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="py-20 flex flex-col items-center justify-center text-center">
              <CheckSquare className="w-10 h-10 text-[#5C6A82] mb-4" />
              <p className="text-white font-medium mb-1">No action items found</p>
              <p className="text-[#5C6A82] text-sm">Try adjusting your search or filters.</p>
            </div>
          )}
        </div>
      </div>
    </>
    )}

    <AnimatePresence>
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="bg-[#1B2333] border border-[rgba(255,255,255,0.1)] rounded-[32px] w-full max-w-md p-8 relative z-10 shadow-2xl"
          >
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 text-[#5C6A82] hover:text-white transition-colors"
            >
              <X size={20} />
            </button>

            <h3 className="text-xl font-bold text-white mb-6">Create Action Item</h3>

            <div className="space-y-5">
              <div>
                <label className="block text-[11px] font-bold text-[#5C6A82] uppercase tracking-widest mb-2">Task Description</label>
                <input 
                  type="text"
                  placeholder="e.g. Design homepage mockups"
                  value={newItem.task}
                  onChange={(e) => setNewItem({...newItem, task: e.target.value})}
                  className="w-full bg-[#0B0F19] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#7C5CFF]/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-[#5C6A82] uppercase tracking-widest mb-2">Owner</label>
                  <input 
                    type="text"
                    placeholder="Assignee name"
                    value={newItem.owner}
                    onChange={(e) => setNewItem({...newItem, owner: e.target.value})}
                    className="w-full bg-[#0B0F19] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#7C5CFF]/50"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#5C6A82] uppercase tracking-widest mb-2">Deadline</label>
                  <input 
                    type="date"
                    value={newItem.deadline}
                    onChange={(e) => setNewItem({...newItem, deadline: e.target.value})}
                    className="w-full bg-[#0B0F19] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#7C5CFF]/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#5C6A82] uppercase tracking-widest mb-2">Priority</label>
                <div className="flex gap-2">
                  {['High', 'Medium', 'Low'].map(p => (
                    <button
                      key={p}
                      onClick={() => setNewItem({...newItem, priority: p})}
                      className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all border ${
                        newItem.priority === p 
                        ? 'bg-[#7C5CFF] border-[#7C5CFF] text-white' 
                        : 'bg-transparent border-[rgba(255,255,255,0.1)] text-[#5C6A82] hover:border-[rgba(255,255,255,0.2)]'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={confirmAddItem}
                disabled={!newItem.task.trim()}
                className="w-full bg-gradient-to-r from-[#7C5CFF] to-[#4DA3FF] hover:brightness-110 disabled:opacity-50 disabled:grayscale text-white font-bold py-4 rounded-xl mt-4 transition-all shadow-glow-sm"
              >
                Create Item
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>

    </AppLayout>
  );
}
