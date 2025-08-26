import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import RestoreIcon from '@mui/icons-material/Restore';
import CircleIcon from '@mui/icons-material/Circle';
import { EmailPreview } from "./EmailPreview";
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import SpamResponse from "./SpamResponse";

export default function Subject() {
  const [inputValue, setInputValue] = useState("");
  const [isColor, setIsColor] = useState('#9ca3af');
  const [isText, setIsText] = useState('Enter a subject line');
  const [data, setData] = useState(null);
  const [response, setResponse] = useState(false);
  const [loading, setLoading] = useState(false);
  const maxLength = 70;
  useEffect(() => {
    if (inputValue.length === 0) {
      setIsColor('#9ca3af'); 
      setIsText('Enter a subject line');
    } else if (inputValue.length < 30) {
      setIsColor("#ef4444"); 
      setIsText('Too short - consider adding more detail');
    } else if (inputValue.length < 50) {
      setIsColor("#22c55e"); 
      setIsText('Optimal length for most email clients');
    } else if (inputValue.length < 70) {
      setIsColor("#eab308"); 
      setIsText('Good length');
    } else {
      setIsColor("#dc2626"); 
      setIsText('Too long');
    }
  }, [inputValue])


  // api call to spamcheck api
  const checkSpam = async () => {
    //checking if input is empty
    if (inputValue.length === 0) return;

    //setting loading state true
    setLoading(true);

    const response = await axios.post('https://api.apilayer.com/spamchecker?threshold=1', inputValue, {
      headers: {
        apikey: "qFd0c2q8OoURX8MFiDDTEAt3d7ih3nVH",
        "Content-Type": "text/plain",
      },
    })
    const data = await response.data;
    //storing response and updating states
    setData(data);
    setResponse(true);
    setLoading(false);

  }

  // added feature to handle Enter key press
  const handleKeyDown = (e) => {

    if (e.key === "Enter") {
      console.log('working');

      e.preventDefault();
      checkSpam();
    }
  };
  return (<>
    <div className="bg-white text-black p-4 rounded w-[90vw] mb-10">

      <h2 className="text-2xl font-semibold mb-4">Subject Line Analysis</h2>
      <p className="mb-2">Email Subject Line</p>
      <input className="border border-gray-300 rounded w-full pb-40 pt-2 pl-2" onKeyDown={handleKeyDown} value={inputValue} type="text" placeholder="Enter your email subject line here..." onChange={(e) => setInputValue(e.target.value)} />
      <div className='flex justify-between mt-2 mb-2'>
        <p className="text-gray-400"> {inputValue.length}/200 characters <span className="font-bold text-lg rounded-full">·</span> {inputValue.length} words</p>
        <button onClick={() => { setInputValue("") }} className='text-gray-400'> <RestoreIcon /> Reset</button>
      </div>
      <div className="bg-slate-100 p-4 rounded mb-4">
        <p className="mb-1">Length Analysis</p>
        <p className="mb-1"> <CircleIcon sx={{ color: isColor, fontSize: 'small' }} /> {isText}</p>
        <div className="h-[7px] bg-gray-400 rounded">
          <div className="h-[7px] rounded" style={{ backgroundColor: isColor, width: inputValue.length < 70 ? `${(inputValue.length / maxLength) * 100}%` : '100%' }}></div>
        </div>
      </div>
      <button className="bg-blue-800 text-white rounded px-4 py-2 w-full" onClick={() => { checkSpam() }}> <WarningAmberIcon sx={{ fontSize: 'small', verticalAlign: 'middle', marginRight: '4px' }} /> Check Spam Score</button>
    </div>
    {/* API response / loading gif display */}
    {loading ?
      <div className="text-center m-10"><img src="/loading.gif" alt="" /></div>
      :
      <SpamResponse className={`${response ? "block" : "hidden"}`} response={data} />
    }
    {/* Email Preview Display */}
    <EmailPreview subject={inputValue} />
  </>
  );
}
