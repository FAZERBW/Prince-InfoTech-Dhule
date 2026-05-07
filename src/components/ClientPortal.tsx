import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, LogOut, Briefcase, Package, AlertTriangle, PlusCircle } from 'lucide-react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { ref, set, get, child } from 'firebase/database';
import { auth, db } from '../lib/firebase';
import { cn } from '../lib/utils';
import { useLanguage } from '../context/LanguageContext';

export function ClientLoginModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { t } = useLanguage();
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [clientData, setClientData] = useState<any>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (currUser) => {
      setUser(currUser);
      if (currUser) {
        // Fetch client data
        const dbRef = ref(db);
        try {
          const snapshot = await get(child(dbRef, `clients/${currUser.uid}`));
          if (snapshot.exists()) {
            setClientData(snapshot.val());
          } else {
            setClientData(null);
            // No profile in DB
            setError('Contact developer, something went wrong.');
          }
        } catch (err) {
          setError('Contact developer, something went wrong.');
        }
      }
      setAuthChecked(true);
    });
    return unsub;
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err: any) {
      setError(err.message || 'Invalid email or password');
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    await signOut(auth);
    setClientData(null);
    setEmail('');
    setPassword('');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-obsidian border border-white/10 p-6 md:p-8 rounded-2xl w-full max-w-lg relative"
        >
          <button onClick={onClose} className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors">
            <X size={24} />
          </button>

          {!authChecked ? (
            <div className="flex justify-center py-10">
              <div className="w-8 h-8 border-4 border-cobalt border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : !user ? (
            <div>
              <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                <User className="text-cobalt" /> Client Portal
              </h3>
              <p className="text-white/60 mb-6 text-sm">Access your projects and active packages.</p>
              
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cobalt/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-1">Password</label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cobalt/50 transition-colors"
                  />
                </div>
                {error && (
                  <div className="text-red-400 text-sm bg-red-400/10 p-3 rounded-lg flex gap-2 items-start">
                    <AlertTriangle size={16} className="mt-0.5 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-cobalt hover:bg-cobalt/90 text-white font-bold py-3 px-4 rounded-lg transition-colors mt-2 flex justify-center items-center gap-2 disabled:opacity-50"
                >
                  {loading ? 'Logging in...' : 'Login'}
                </button>
              </form>
            </div>
          ) : (
            <div>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                    Welcome back!
                  </h3>
                  <p className="text-white/60 text-sm">{user.email}</p>
                </div>
                <button onClick={handleLogout} className="flex items-center gap-1 text-sm bg-white/10 hover:bg-white/20 text-white py-1.5 px-3 rounded-lg transition-colors">
                  <LogOut size={14} /> Logout
                </button>
              </div>

              {clientData ? (
                <div className="space-y-6">
                  <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-3 text-cobalt font-bold">
                      <Package size={18} /> Current Package
                    </div>
                    <div className="text-white font-medium">{clientData.package || 'No package listed'}</div>
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-3 text-cobalt font-bold">
                      <Briefcase size={18} /> Projects
                    </div>
                    {clientData.projects && clientData.projects.length > 0 ? (
                      <ul className="space-y-2">
                        {clientData.projects.map((proj: any, idx: number) => (
                          <li key={idx} className="flex justify-between items-center text-sm">
                            <span className="text-white">{proj.name}</span>
                            {proj.link && (
                              <a href={proj.link} target="_blank" rel="noopener noreferrer" className="text-cobalt hover:underline">
                                View Project
                              </a>
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-white/50 text-sm">No active projects found.</p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-8 text-center bg-white/5 border border-white/10 rounded-xl">
                  {error ? (
                    <>
                      <AlertTriangle size={32} className="text-red-400 mb-3" />
                      <p className="text-red-400 font-medium px-4">{error}</p>
                    </>
                  ) : (
                    <div className="w-8 h-8 border-4 border-cobalt border-t-transparent rounded-full animate-spin"></div>
                  )}
                </div>
              )}
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export function AddCustomerModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [packageName, setPackageName] = useState('');
  const [projName, setProjName] = useState('');
  const [projLink, setProjLink] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      // Create user
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const uid = userCredential.user.uid;
      
      // Save data
      await set(ref(db, `clients/${uid}`), {
        email,
        package: packageName,
        projects: [
          { name: projName, link: projLink }
        ]
      });

      // since creating user logged us in as them, sign out to return to previous state (optional depending on use case, but Fardeen probably wants to stay out)
      await signOut(auth);
      setMessage('Customer added successfully! You were signed out of their account just in case.');
      setEmail(''); setPassword(''); setPackageName(''); setProjName(''); setProjLink('');
    } catch (err: any) {
      setMessage(`Error: ${err.message}`);
    }
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-obsidian border border-green-500/30 p-6 md:p-8 rounded-2xl w-full max-w-lg relative"
        >
          <button onClick={onClose} className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors">
            <X size={24} />
          </button>
          
          <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
            <PlusCircle className="text-green-400" /> Temporary: Add Client
          </h3>
          <p className="text-white/60 mb-6 text-sm">This is to easily add a customer to firebase.</p>
          
          <form onSubmit={handleAdd} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white/70 mb-1">Email</label>
                <input required type="email" value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-white/70 mb-1">Password</label>
                <input required type="password" value={password} onChange={(e)=>setPassword(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white text-sm" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-white/70 mb-1">Package Name</label>
              <input required type="text" value={packageName} onChange={(e)=>setPackageName(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white text-sm" placeholder="e.g. Startup MVP" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white/70 mb-1">Project Name</label>
                <input required type="text" value={projName} onChange={(e)=>setProjName(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white text-sm" placeholder="e.g. Shop Website" />
              </div>
              <div>
                <label className="block text-sm font-medium text-white/70 mb-1">Project Link</label>
                <input type="url" value={projLink} onChange={(e)=>setProjLink(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white text-sm" placeholder="https://..." />
              </div>
            </div>

            {message && <div className="text-sm p-3 bg-white/10 rounded break-words text-white/80">{message}</div>}

            <button disabled={loading} type="submit" className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-4 rounded-lg transition-colors mt-4">
              {loading ? 'Creating...' : 'Create Customer Record'}
            </button>
          </form>

        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
