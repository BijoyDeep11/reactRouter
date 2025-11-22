import React, { useEffect, useState } from 'react'

function Github() {
    const [data, setData] = useState([])
    useEffect(() => {
        fetch('https://api.github.com/users/octocat/followers')
            .then(response => response.json())
            .then(data => {
                console.log(data);
                setData(data)
            });
    }, []);
  return (      
    <>
      <div className='text-center m-4 bg-gray-500 text-white text-3xl'>Github Followers: {data.length}</div>
      <img src={data[0]?.avatar_url} alt="" />
    </>
  )
}

export default Github