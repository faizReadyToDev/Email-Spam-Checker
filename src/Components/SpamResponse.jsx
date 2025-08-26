import React from "react";
import TaskAltIcon from '@mui/icons-material/TaskAlt';
//used prop drilling to send data from parent to child component
export default function SpamResponse({className='',response}) {
    return (
        <div className={className + " bg-white text-black p-4 rounded w-[90vw] mt-4 mb-10"}>
            <h2 className="text-2xl font-semibold mb-4">Spam Analysis Results</h2>
            <div className="flex justify-between mb-2 text-sm">
                <span className="text-gray-400">Spam Score: </span>
                <span className="text-orange-500">{response?.score}/10</span>
            </div>
            <div className="flex justify-between mb-2 text-sm">
                <span className="text-gray-400">Spam: </span>
                <span className="text-green-700 bg-green-300 px-3 rounded-md">{response?.is_spam ? "Yes" : "No"}</span>
            </div>
            <p className="text-green-700 mb-2 text-sm"><TaskAltIcon sx={{ fontSize: 'small', verticalAlign: 'middle', marginRight: '4px' }} /> {response?.result}</p>

            <hr style={{color: '#9ca3af'}} className="my-2" />

            <p className="text-gray-400 text-xs">checked at {new Date().toLocaleTimeString()}</p>
        </div>
    );
}
