import React, { useState } from 'react'
import NavigationBar from './NavigationBar'

const ViewStudent = () => {
  const [data, changeData] = useState(
    [
      { "name": "siya", "avatar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8wukRkf8k1O6NUjJbiieWiSu8nEtsrTf95795Gpxkbw&s", "Admno": "01mca", "class": "s1" },
      { "name": "miya", "avatar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8wukRkf8k1O6NUjJbiieWiSu8nEtsrTf95795Gpxkbw&s", "Admno": "02mca", "class": "s1" },
      { "name": "seetha", "avatar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8wukRkf8k1O6NUjJbiieWiSu8nEtsrTf95795Gpxkbw&s", "Admno": "03mca", "class": "s1" },
      { "name": "Luke", "avatar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8wukRkf8k1O6NUjJbiieWiSu8nEtsrTf95795Gpxkbw&s", "Admno": "04mca", "class": "s1" },
      { "name": "sunny", "avatar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8wukRkf8k1O6NUjJbiieWiSu8nEtsrTf95795Gpxkbw&s", "Admno": "05mca", "class": "s1" }
    ]
  )
  return (
    <div>
      <NavigationBar />
      <div className="container">
        <div className="row">
          <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12"></div>
          <div className="row g-3">

            {data.map(
              (value,index)=>{
                return (
                  <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">

              <div class="card" >
                <img src={value.avatar} class="card-img-top" alt="..."></img>
                <div class="card-body">
                  <h5 class="card-title">{value.name}</h5>
                </div>
                <ul class="list-group list-group-flush">
                  <li class="list-group-item">{value.Admno}</li>
                  <li class="list-group-item">{value.class}</li>
                  <li class="list-group-item">   <a href="#" class="btn btn-success">View Details</a></li>
                </ul>
              </div>
            </div>
                )

              }
            )}

          </div>
        </div>
      </div>
    </div>
  )
}

export default ViewStudent