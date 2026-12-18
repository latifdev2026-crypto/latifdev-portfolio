import React,{useState} from 'react';
import { motion,AnimatePresence } from 'framer-motion';
import { Trash2,X,AlertTriangle } from 'lucide-react';
import axios from 'axios';

const ProjectDelete = () => {
    const [showConfirm,setShowConfirm] = useState(false);
    const [leading,setLoading] = useState(false);

    const deleteHandler = async()=>{
        try{
           setLoading(true);
           await axios.delete(`http://localhost:5000/api/projects/${id}`);
           setShowConfirm(false);

        //    ui delete record...
        if(onDeleted){
            onDeleted(Project.id);
        }
        }catch(error){
           console.error('Delete error:',error);
           alert(
            error.response?.data?.message || 'Failed to delete project'
           );
        }finally{
            setLoading(false);
        }
    }
  return (
    <>
      {/* project card */}
      <div className='group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-red-500/30'>
        <h2 className="mb-2 text-xl font-bold text-white">Project title</h2>
      </div>
    </>
  )
}

export default ProjectDelete
