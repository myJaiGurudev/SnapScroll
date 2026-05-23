import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

    const [userData, setUserData] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);

    const getData = async () => {
        try{
            const { data } = await axios.get(
                `https://picsum.photos/v2/list?page=${currentPage}&limit=30`
            );

            setUserData(data);
        }
        catch(err){
            console.log(err);
        }
    };

    useEffect(() => {
        getData();
    }, [currentPage]);

    return (
        <div className='main'>

            <h1>
                Image Gallery
            </h1>

            <div className='imgDiv'>

                {
                    userData.length > 0
                    ?
                    userData.map((user) => {
                        return (
                            <div className='profile' key={user.id}>
                                <img src={user.download_url} alt="img" />
                                <p>{user.author}</p>
                            </div>
                        )
                    })
                    :
                    <h2>No User Available</h2>
                }

            </div>

            <div className='buttonDiv'>

                <button
                    className='prevBtn'
                    onClick={() => {
                        if(currentPage > 1){
                            setCurrentPage(currentPage - 1);
                        }
                    }}
                >
                    ⬅ Prev
                </button>

                <h2>
                    Page {currentPage}
                </h2>

                <button
                    className='nextBtn'
                    onClick={() => {
                        setCurrentPage(currentPage + 1);
                    }}
                >
                    Next ➜
                </button>

            </div>

        </div>
    )
}

export default App