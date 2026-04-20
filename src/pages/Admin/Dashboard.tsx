import React, { useState, useEffect, useMemo } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Pizza as PizzaIcon, 
  LayoutDashboard, 
  LogOut, 
  Plus, 
  Edit2, 
  Trash2, 
  CheckCircle, 
  Clock, 
  X,
  Truck,
  MoreVertical,
  ChevronRight,
  TrendingUp,
  Users,
  Search,
  Settings,
  Bell,
  Calendar,
  DollarSign,
  Package,
  Activity
} from 'lucide-react';
import { pizzaService } from '../../services/pizzaService.ts';
import { orderService } from '../../services/orderService.ts';
import { Pizza, Order } from '../../types.ts';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

// Enhanced Admin Layout
function AdminLayout({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (localStorage.getItem('admin_auth') !== 'true') {
      navigate('/admin/login');
    }
  }, [navigate]);

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('admin_auth');
    navigate('/admin/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Orders Center', path: '/admin/dashboard/orders', icon: ShoppingBag },
    { name: 'Menu Master', path: '/admin/dashboard/menu', icon: PizzaIcon },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col lg:flex-row">
      {/* Mobile Sidebar Toggle Header */}
      <header className="lg:hidden h-20 bg-stone-950 flex items-center justify-between px-6 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="bg-brand-red w-8 h-8 rounded-lg flex items-center justify-center">
             <PizzaIcon className="text-white w-5 h-5" />
          </div>
          <span className="text-lg font-black text-white tracking-widest uppercase">KING Admin</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-white">
          {isSidebarOpen ? <X /> : <MoreVertical />}
        </button>
      </header>

      {/* Sidebar Overlay for Mobile */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-stone-950/60 backdrop-blur-sm z-[55] lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`w-72 bg-stone-950 fixed lg:sticky top-0 h-screen z-[60] flex flex-col shadow-2xl transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-8 pb-12 hidden lg:flex items-center gap-4">
          <div className="bg-brand-red w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg shadow-brand-red/20">
             <PizzaIcon className="text-white w-7 h-7" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black text-white tracking-widest uppercase">KING<span className="text-brand-red italic">OS</span></span>
            <span className="text-[10px] text-stone-600 font-bold uppercase tracking-widest">Admin Portal v2.0</span>
          </div>
        </div>

        <nav className="flex-grow px-4 space-y-1 mt-8 lg:mt-0">
          {navItems.map(item => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-4 px-6 py-4 rounded-2xl font-black uppercase text-xs tracking-widest transition-all ${
                  isActive 
                    ? 'bg-brand-red text-white shadow-xl shadow-brand-red/10' 
                    : 'text-stone-500 hover:text-white hover:bg-white/5'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
        
        <div className="p-6 border-t border-white/5 mt-auto">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-2xl font-black uppercase text-xs tracking-widest text-stone-500 hover:text-red-400 hover:bg-red-400/5 transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow min-h-screen flex flex-col overflow-x-hidden">
        {/* Top Header Desktop */}
        <header className="hidden lg:flex h-24 bg-white border-b items-center justify-between px-12 sticky top-0 z-10">
          <div className="flex items-center gap-4">
             <div className="p-3 bg-stone-100 rounded-xl text-stone-600">
               <Calendar className="w-4 h-4" />
             </div>
             <span className="text-stone-900 font-bold text-sm">{new Date().toDateString()}</span>
          </div>
          
          <div className="flex items-center gap-6">
            <button className="relative p-2 text-stone-600 hover:text-brand-red transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-red rounded-full"></span>
            </button>
            <div className="w-px h-8 bg-stone-200"></div>
            <div className="flex items-center gap-3">
               <div className="text-right">
                 <p className="text-xs font-black uppercase tracking-widest text-stone-950">PK Admin</p>
                 <p className="text-[10px] font-bold text-stone-600">Super User</p>
               </div>
               <div className="w-10 h-10 rounded-full bg-stone-900 border-2 border-white shadow-md flex items-center justify-center text-white font-black">
                 A
               </div>
            </div>
          </div>
        </header>

        <div className="p-6 md:p-12 flex-grow overflow-y-auto w-full max-w-full">
          {children}
        </div>
      </main>
    </div>
  );
}

function StatCard({ label, value, icon: Icon, trend, color }: any) {
  return (
    <div className="bg-white p-8 rounded-[2rem] border shadow-sm group hover:border-brand-red transition-all">
      <div className="flex items-center justify-between mb-6">
        <div className={`p-4 rounded-2xl ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        {trend && (
          <span className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-green-500">
            <TrendingUp className="w-3 h-3" /> {trend}
          </span>
        )}
      </div>
      <p className="text-stone-600 font-black uppercase tracking-widest text-[10px] mb-2">{label}</p>
      <h3 className="text-3xl font-black text-stone-950">{value}</h3>
    </div>
  );
}

function Overview() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [pizzas, setPizzas] = useState<Pizza[]>([]);

  useEffect(() => {
    const unsubOrders = orderService.subscribeToOrders(setOrders);
    const unsubPizzas = pizzaService.subscribeToPizzas(setPizzas);
    return () => { unsubOrders(); unsubPizzas(); };
  }, []);

  const totalRevenue = useMemo(() => orders.filter(o => o.status === 'delivered').reduce((acc, o) => acc + o.total, 0), [orders]);
  
  // Dummy chart data
  const chartData = [
    { name: 'Mon', sales: 4000 },
    { name: 'Tue', sales: 3000 },
    { name: 'Wed', sales: 5000 },
    { name: 'Thu', sales: 2780 },
    { name: 'Fri', sales: 6890 },
    { name: 'Sat', sales: 9390 },
    { name: 'Sun', sales: 8490 },
  ];

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Total Revenue" value={`Rs. ${totalRevenue.toLocaleString()}`} icon={DollarSign} trend="+12.5%" color="bg-brand-red" />
        <StatCard label="Active Orders" value={orders.filter(o => o.status === 'pending').length} icon={ShoppingBag} color="bg-orange-500" />
        <StatCard label="Menu Items" value={pizzas.length} icon={Package} color="bg-stone-950" />
        <StatCard label="Avg. Order" value="Rs. 1,450" icon={Activity} color="bg-blue-500" />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Sales Chart */}
        <div className="lg:col-span-2 bg-white p-10 rounded-[2.5rem] border shadow-sm">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-lg font-black uppercase tracking-widest text-stone-950">Revenue Overview</h3>
            <select className="bg-stone-100 border-none rounded-xl px-4 py-2 text-xs font-black uppercase tracking-widest outline-none">
              <option>Last 7 Days</option>
              <option>Monthly</option>
            </select>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: '#64748b' }} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0c0a09', border: 'none', borderRadius: '16px', color: '#fff' }}
                  itemStyle={{ color: '#ef4444', fontWeight: 900 }}
                  labelStyle={{ display: 'none' }}
                />
                <Area type="monotone" dataKey="sales" stroke="#ef4444" strokeWidth={4} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Live Feed */}
        <div className="bg-white p-10 rounded-[2.5rem] border shadow-sm">
           <h3 className="text-lg font-black uppercase tracking-widest text-stone-950 mb-10">Live Orders</h3>
           <div className="space-y-6">
              {orders.slice(0, 4).map(order => (
                <div key={order.id} className="flex gap-4 items-start p-4 bg-stone-50 rounded-2xl group hover:bg-stone-100 transition-all border border-transparent hover:border-stone-200">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shrink-0 shadow-sm font-black text-stone-950">
                    O
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-black text-xs uppercase tracking-widest text-stone-950">{order.customerName}</h4>
                      <span className="text-[10px] font-black uppercase text-brand-red italic">{order.status}</span>
                    </div>
                    <p className="text-[10px] text-stone-600 font-bold mb-2">{order.items.length} items • Rs. {order.total}</p>
                    <Link to="/admin/dashboard/orders" className="text-[9px] font-black uppercase tracking-[0.2em] text-stone-600 hover:text-stone-950 transition-colors">Details &rarr;</Link>
                  </div>
                </div>
              ))}
              {orders.length === 0 && <p className="text-center py-12 text-stone-400 text-xs font-black uppercase tracking-widest opacity-50">Watching for orders...</p>}
           </div>
        </div>
      </div>
    </div>
  );
}

function OrderManagement() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState('all');
  
  useEffect(() => {
    return orderService.subscribeToOrders(setOrders);
  }, []);

  const handleUpdateStatus = (id: string, status: Order['status']) => {
    orderService.updateOrderStatus(id, status);
  };

  const filteredOrders = orders.filter(o => filter === 'all' || o.status === filter);

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <h1 className="text-5xl font-display font-black uppercase italic mb-4">Command <span className="text-brand-red">Center</span></h1>
          <p className="text-stone-900 font-bold max-w-xl">Live delivery management system. Real-time updates from Nazimabad.</p>
        </div>
        <div className="flex gap-3 p-2 bg-white rounded-2xl border shadow-sm no-scrollbar overflow-x-auto">
          {['all', 'pending', 'confirmed', 'delivering', 'delivered'].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-5 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                filter === s ? 'bg-stone-950 text-white shadow-xl' : 'text-stone-700 hover:text-stone-950'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      
      <div className="grid gap-6">
        {filteredOrders.map(order => (
          <div key={order.id} className="bg-white p-10 rounded-[3rem] border shadow-sm flex flex-col lg:flex-row lg:items-center gap-12 group hover:border-brand-red/30 transition-all">
            <div className="w-16 h-16 bg-stone-950 rounded-3xl flex items-center justify-center shrink-0 text-white font-black italic text-2xl shadow-xl">
              {order.customerName.charAt(0)}
            </div>
            
            <div className="flex-grow grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-stone-950">
               <div>
                  <p className="text-[10px] font-black text-stone-500 uppercase tracking-widest mb-2 border-b border-stone-100 pb-1">Customer Info</p>
                  <h4 className="font-black text-xs uppercase tracking-widest">{order.customerName}</h4>
                  <p className="text-[10px] font-bold text-stone-600 mt-1">{order.phone}</p>
               </div>
               <div>
                  <p className="text-[10px] font-black text-stone-500 uppercase tracking-widest mb-2 border-b border-stone-100 pb-1">Ordered Items</p>
                  <div className="flex flex-wrap gap-1">
                    {order.items.map((i, idx) => (
                      <span key={idx} className="px-2 py-1 bg-stone-100 text-stone-950 text-[9px] font-black uppercase tracking-widest rounded-lg border border-stone-200">
                        {i.quantity}x {i.name} ({i.size})
                      </span>
                    ))}
                  </div>
               </div>
               <div>
                  <p className="text-[10px] font-black text-stone-500 uppercase tracking-widest mb-2 border-b border-stone-100 pb-1">Financials</p>
                  <h4 className="font-black text-sm uppercase tracking-widest text-brand-red">Rs. {order.total}</h4>
                  <p className="text-[10px] font-bold text-stone-600 mt-1 uppercase italic">{order.items.length} units total</p>
               </div>
               <div>
                  <p className="text-[10px] font-black text-stone-500 uppercase tracking-widest mb-2 border-b border-stone-100 pb-1">Current Status</p>
                  <div className="flex items-center gap-3">
                     <div className={`w-2.5 h-2.5 rounded-full shadow-sm ${
                       order.status === 'pending' ? 'bg-orange-500 animate-pulse' :
                       order.status === 'delivered' ? 'bg-green-500' : 
                       order.status === 'cancelled' ? 'bg-stone-300' : 'bg-blue-500 animate-pulse'
                     }`}></div>
                     <span className="font-black text-xs uppercase tracking-widest italic">{order.status}</span>
                  </div>
               </div>
            </div>

            <div className="flex items-center gap-4 border-t lg:border-t-0 lg:border-l pt-8 lg:pt-0 lg:pl-12">
               <select 
                 value={order.status}
                 onChange={(e) => handleUpdateStatus(order.id, e.target.value as any)}
                 className="bg-stone-50 border-none rounded-xl px-6 py-4 text-[10px] font-black uppercase tracking-widest outline-none cursor-pointer hover:bg-stone-100 transition-colors"
               >
                 <option value="pending">Shift to Pending</option>
                 <option value="confirmed">Confirm Order</option>
                 <option value="delivering">Start Delivery</option>
                 <option value="delivered">Mark Delivered</option>
                 <option value="cancelled">Cancel Order</option>
               </select>
               <button className="p-4 bg-stone-50 rounded-xl text-stone-400 hover:text-stone-950 transition-colors">
                  <X />
               </button>
            </div>
          </div>
        ))}
        {filteredOrders.length === 0 && (
          <div className="py-32 text-center bg-white rounded-[3rem] border border-dashed border-stone-200">
             <div className="w-20 h-20 bg-stone-50 rounded-full flex items-center justify-center mx-auto mb-6 text-stone-200">
                <ShoppingBag className="w-10 h-10" />
             </div>
             <p className="text-stone-400 font-black uppercase tracking-[0.3em] text-sm">No orders found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function MenuManagement() {
  const [pizzas, setPizzas] = useState<Pizza[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: 0,
    category: 'Chicken',
    image: '',
    available: true
  });

  useEffect(() => {
    return pizzaService.subscribeToPizzas(setPizzas);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await pizzaService.updatePizza(editingId, form);
    } else {
      await pizzaService.addPizza(form);
    }
    setShowModal(false);
    setEditingId(null);
    setForm({ name: '', description: '', price: 0, category: 'Chicken', image: '', available: true });
  };

  const handleEdit = (p: Pizza) => {
    setForm({ ...p });
    setEditingId(p.id);
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this pizza?')) {
      await pizzaService.deletePizza(id);
    }
  };

  const filteredPizzas = pizzas.filter(p => !!p.image && p.image.trim() !== '');

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-5xl font-display font-black uppercase italic mb-4">Master <span className="text-brand-red">Menu</span></h1>
          <p className="text-stone-900 font-bold">Manage your kitchen offerings. {filteredPizzas.length} flavors and counting.</p>
        </div>
        <button 
          onClick={() => { setShowModal(true); setEditingId(null); }}
          className="bg-brand-red text-white py-5 px-10 rounded-[2rem] font-black uppercase text-xs tracking-widest shadow-2xl hover:scale-105 transition-all flex items-center gap-3"
        >
          <Plus className="w-5 h-5" /> Add Piece
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredPizzas.map(pizza => (
          <div key={pizza.id} className="bg-white rounded-[3rem] overflow-hidden border shadow-sm group hover:border-brand-red transition-all flex flex-col relative">
            <div className="aspect-[4/3] relative overflow-hidden transition-all duration-700">
               <img src={pizza.image} alt={pizza.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" referrerPolicy="no-referrer" />
               <div className="absolute top-6 left-6">
                 <span className="px-4 py-1.5 bg-stone-900/80 backdrop-blur-md text-white text-[9px] font-black uppercase tracking-widest rounded-lg">{pizza.category}</span>
               </div>
            </div>
            <div className="p-8 flex flex-col flex-grow">
               <h3 className="text-lg font-black uppercase italic mb-2 tracking-tight">{pizza.name}</h3>
               <p className="text-brand-red font-black text-xs mb-8">Rs. {pizza.price}</p>
               
               <div className="flex gap-4 mt-auto">
                 <button 
                  onClick={() => handleEdit(pizza)}
                  className="flex-grow py-4 bg-stone-50 border border-stone-200 text-stone-950 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-stone-950 hover:text-white transition-all flex items-center justify-center gap-2"
                 >
                   Edit
                 </button>
                 <button 
                  onClick={() => handleDelete(pizza.id)}
                  className="p-4 bg-stone-50 border border-stone-200 text-stone-400 rounded-2xl hover:bg-red-500 hover:text-white hover:border-red-500 transition-all"
                 >
                   <Trash2 className="w-4 h-4" />
                 </button>
               </div>
            </div>
            {!pizza.available && (
              <div className="absolute inset-0 bg-stone-950/60 backdrop-blur-[2px] flex items-center justify-center pointer-events-none p-12 text-center">
                 <span className="text-white font-black text-xs uppercase tracking-[0.3em] border-2 border-white/20 p-4 rounded-2xl">Archived</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Editor Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setShowModal(false)}
               className="absolute inset-0 bg-stone-950/90 backdrop-blur-md"
             />
             <motion.div 
               initial={{ scale: 0.95, opacity: 0, y: 20 }}
               animate={{ scale: 1, opacity: 1, y: 0 }}
               exit={{ scale: 0.95, opacity: 0, y: 20 }}
               className="relative bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl p-16 overflow-hidden max-h-[90vh] overflow-y-auto custom-scrollbar"
             >
                <div className="mb-12">
                   <h2 className="text-4xl font-display font-black uppercase italic mb-2">{editingId ? 'Refine' : 'Add'} Pizza</h2>
                   <p className="text-stone-400 font-bold">Update your king's menu offerings.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                   <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <label className="block text-[10px] font-black text-stone-400 mb-4 uppercase tracking-[0.2em]">Flavor Name</label>
                        <input required type="text" className="w-full px-6 py-4 bg-stone-50 border-none rounded-2xl outline-none focus:ring-4 focus:ring-brand-red/5 transition-all text-xs font-bold uppercase tracking-widest" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Chicken Supreme" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-stone-400 mb-4 uppercase tracking-[0.2em]">Base Price (Rs.)</label>
                        <input required type="number" className="w-full px-6 py-4 bg-stone-50 border-none rounded-2xl outline-none focus:ring-4 focus:ring-brand-red/5 transition-all text-xs font-bold uppercase tracking-widest" value={form.price} onChange={e => setForm({...form, price: Number(e.target.value)})} placeholder="1000" />
                      </div>
                   </div>

                   <div>
                      <label className="block text-[10px] font-black text-stone-400 mb-4 uppercase tracking-[0.2em]">Description / Ingredients</label>
                      <textarea required rows={3} className="w-full px-6 py-4 bg-stone-50 border-none rounded-2xl outline-none focus:ring-4 focus:ring-brand-red/5 transition-all text-xs font-bold tracking-tight resize-none" value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Delicious toppings..." />
                   </div>

                   <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <label className="block text-[10px] font-black text-stone-400 mb-4 uppercase tracking-[0.2em]">Cuisine Category</label>
                        <select className="w-full px-6 py-4 bg-stone-50 border-none rounded-2xl outline-none focus:ring-4 focus:ring-brand-red/5 transition-all text-xs font-black uppercase tracking-widest cursor-pointer" value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
                          <option>Chicken</option>
                          <option>Beef</option>
                          <option>Veggie</option>
                          <option>Special</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-stone-400 mb-4 uppercase tracking-[0.2em]">Imagery URL</label>
                        <input required type="text" className="w-full px-6 py-4 bg-stone-50 border-none rounded-2xl outline-none focus:ring-4 focus:ring-brand-red/5 transition-all text-xs font-bold tracking-tight" value={form.image} onChange={e => setForm({...form, image: e.target.value})} placeholder="Unsplash URL" />
                      </div>
                   </div>

                   <div className="flex items-center gap-4 p-6 bg-stone-50 rounded-2xl">
                      <input type="checkbox" id="avail" checked={form.available} onChange={e => setForm({...form, available: e.target.checked})} className="w-6 h-6 rounded-lg accent-brand-red cursor-pointer" />
                      <label htmlFor="avail" className="text-xs font-black uppercase tracking-widest text-stone-600 cursor-pointer">Available for order</label>
                   </div>

                   <button type="submit" className="w-full py-6 bg-stone-950 text-white rounded-[2rem] font-black uppercase text-sm tracking-[0.2em] shadow-2xl hover:bg-brand-red transition-all active:scale-95">
                     {editingId ? 'Commit Changes' : 'Draft New Pizza'}
                   </button>
                </form>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <div className="bg-[#F8F9FA]">
      <AdminLayout>
        <Routes>
          <Route index element={<Overview />} />
          <Route path="orders" element={<OrderManagement />} />
          <Route path="menu" element={<MenuManagement />} />
        </Routes>
      </AdminLayout>
    </div>
  );
}
