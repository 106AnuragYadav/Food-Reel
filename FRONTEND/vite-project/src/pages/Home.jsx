import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaRegHeart } from "react-icons/fa6";
import { BsHeartFill } from "react-icons/bs";

const Home = () => {
  const videoRefs = useRef([]);
  const [vedio, setvedio] = useState([])
  // const [route, setroute] = useState()
  const [like, setlike] = useState({})
  const [isMuted, setIsMuted] = useState(true);



  const navigate = useNavigate();
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/food", { withCredentials: true })
      .then((res) => {
        setvedio(res.data.items);
      })
      .catch((err) => {
        if (err) {
          navigate("/user/register")
        }
      })
  }, []);
  // const submitHandlerDelete = ()=>{

  //     axios.get("http://localhost:3000/user/logout",{withCredentials:true})
  //     .then((res)=>{
  //         setroute(res.data)
  //         navigate("/")
  //     })
  //     .then((err)=>{
  //         console.log(err )
  //     })
  // }
  useEffect(() => {

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;

          if (entry.intersectionRatio >= 0.7) {
            video.play().catch(() => { });
          } else {
            video.pause();
          }
        });
      },
      {
        threshold: 0.7,
      }
    );
    videoRefs.current.forEach((video) => {
      if (video) observer.observe(video);
    });


  }, [vedio]);

  async function HandlerLike(item) {

    const response = await axios.post("http://localhost:3000/api/food/like", { foodId: item._id }, { withCredentials: true })

    if (response.data.like) {
      console.log("Video liked");
      setvedio((prev) => prev.map((v) => v._id === item._id ? { ...v, likecounter: v.likecounter + 1 } : v))
    } else {
      console.log("Video unliked");
      setvedio((prev) => prev.map((v) => v._id === item._id ? { ...v, likecounter: v.likecounter - 1 } : v))
    }

  }

  const toggleMute = () => {
    setIsMuted((res) => !res);
  };


  // console.log("videovideovideovideovideovideovideo", vedio)

  return (
    <div className="h-screen w-full bg-black flex justify-center">
      <div className="w-[390px] h-screen overflow-y-scroll snap-y snap-mandatory">
        {vedio.map((item, index) => (
          <div key={item._id} className="h-screen snap-start relative">
            {/* {console.log("itemitemitemitemitemitemitem", item)} */}
            <video
              ref={(el) => (videoRefs.current[index] = el)}
              src={item.video}
              className="h-full w-full object-cover"
              loop
              playsInline
              muted={isMuted}
            />
            <button
              onClick={() => HandlerLike(item)}
              className="absolute right-4 bottom-40 flex flex-col items-center"
            >
              {like[item] ? (
                <BsHeartFill className=" text-red-500 text-3xl" />
              ) : (
                <FaRegHeart className="text-white text-3xl" />
              )}

              <span className="text-white text-sm">
                {item.likecounter }
              </span>
            </button>
            <button
              onClick={toggleMute}
              className="absolute right-4 bottom-56 bg-black/50 text-white px-3 py-2 rounded-full"
            >
              {isMuted ? "🔇" : "🔊"}
            </button>

            <div>

            </div>
            <div className="absolute bottom-24 left-4 text-white">
              <p>{item.description}</p>
              <div>

                {/* <h1>{route}</h1> */}
                <Link to={"/user/profile/" + item?.foodPartner} className="text-white bg-red-700" >Visit
                  {item.foodPartnerName}'s Profile
                </Link>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default Home;
