export type StageStatus = 'pending' | 'in_review' | 'approved' | 'rejected'
export type ReviewStage = { name: string; status: StageStatus; note: string; updatedAt?: string }
export type ConversationMessage = { id: string; from: 'admin' | 'student'; text: string; createdAt: string }
export type DocumentItem = { name: string; size: number; type: string; dataUrl?: string; requested?: boolean }
export type LCApplication = {
  id: string; fullName: string; mobile: string; grNumber: string; admissionYear: string;
  course: string; branch: string; createdAt: string; overallStatus: string;
  documents: Record<string, DocumentItem>; extraDocuments: DocumentItem[];
  stages: ReviewStage[]; messages: ConversationMessage[];
}
const DB_NAME = 'saboolc-demo'; const STORE = 'applications';
const STAGES = ['Application received','Head of the Department','Incharge F.E.','Training and Placement Cell','Workshop Supdt','Librarian','Accountant / Fees Clerk','Remarks of Registrar','Date of issue of LC No.'];
function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve,reject) => {
    const request = indexedDB.open(DB_NAME,1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE,{keyPath:'id'});
    request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error);
  });
}
export function makeStages(): ReviewStage[] { return STAGES.map((name,i)=>{ const status: StageStatus = i===0?'approved':i===1?'in_review':'pending'; return {name,status,note:i===0?'Application received.':''}; }); }
export async function saveApplication(app: LCApplication) {
  const db=await openDB(); await new Promise<void>((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).put(app);tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);});
  window.dispatchEvent(new Event('saboolc-applications-updated'));
}
export async function getApplications(): Promise<LCApplication[]> {
  const db=await openDB(); return new Promise((resolve,reject)=>{const req=db.transaction(STORE,'readonly').objectStore(STORE).getAll();req.onsuccess=()=>resolve((req.result as LCApplication[]).sort((a,b)=>b.createdAt.localeCompare(a.createdAt)));req.onerror=()=>reject(req.error);});
}
export async function getApplication(id:string): Promise<LCApplication|undefined> {
  const db=await openDB(); return new Promise((resolve,reject)=>{const req=db.transaction(STORE,'readonly').objectStore(STORE).get(id);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});
}
export async function updateApplication(app:LCApplication) { await saveApplication(app); }
export const stageNames = STAGES;
