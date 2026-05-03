import axios from 'axios';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
const CreateFood = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [video, setVideo] = useState(null);
  const navigate = useNavigate()





  const handleUpload = async () => {
    if (!name || !description || !video) {
      alert("Please fill all fields");
         setDescription('');
      setName('');
      setVideo(null);
     
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("video", video);
 


    try {
      const res = await axios.post(
        "http://localhost:3000/api/food",
        formData,
        {
          withCredentials: true, 
        }
      );

      alert("Food uploaded successfully");
      console.log(res.data);
      navigate("/Home")
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  return (
    <div className="w-full min-h-screen bg-blue-950 flex justify-center items-center">
     <div className='absolute mb-96 to-blue-300 underline'>
       <Link to="/" className="   bg-blue-900  text-white rounded-md ">Back To Page</Link>
     </div>
      
     
     
    
      <div className="bg-blue-600 flex flex-col gap-6 rounded-lg p-6">

        <input
          type="file"
          accept="video/*"
          className="border bg-blue-950 text-white rounded-lg"
          onChange={(e) => setVideo(e.target.files[0])}
        />

        <input
          type="text"
          placeholder="eg - Spicy Paneer"
          className="border bg-blue-950 text-white rounded-lg"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="eg - Most popular spicy dish"
          className="border bg-blue-950 text-white rounded-lg"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
           onClick={handleUpload}
          className="bg-blue-950 text-white rounded-md p-2"
        >
          Upload Food
        </button>

      </div>


    </div>
  );
};

export default CreateFood;
