import React, { useState, useEffect } from 'react';
import sun from './assets/icon-sunny.webp'
import rain from './assets/icon-rain.webp'
import drizzle from './assets/icon-drizzle.webp'
import cloudy from './assets/icon-partly-cloudy.webp'
import storm from './assets/icon-storm.webp'
import snowy from './assets/icon-snow.webp'

import fog from './assets/icon-fog.webp'
import down from './assets/icon-dropdown.svg'
import cast from './assets/icon-overcast.webp'
import Select from 'react-select'; 

const bottom = () => {
   const [selectedDate, setSelectedDate] = useState('Tuesday');
     const [visibleCount, setVisibleCount] = useState(1);

  const handleDateChange = (event) => {
    setSelectedDate(event.target.value);
        setVisibleCount(1); 
  };
  
    const hourlyData = {
  Monday: [{ time: '3PM', temp: 18 }, { time: '1PM', temp: 39 }, { time: '9AM', temp: 51 }, { time: '7AM', temp: 39 }, { time: '12PM', temp: 1 }, { time: '2PM', temp: -9 }, { time: '4PM', temp: 3 }],
  Tuesday: [{ time: '3PM', temp: 20 }, { time: '1AM', temp: 91 }, { time: '7PM', temp: 34 }, { time: '2AM', temp: 51 }, { time: '2PM', temp: 0 }, { time: '12AM', temp: -11 }, { time: '6PM', temp: 321 }, ],
  Wednesday: [{ time: '3PM', temp: 22 }, { time: '6PM', temp: 13 }, { time: '3AM', temp: 31 }, { time: '9PM', temp: 61 }, { time: '8PM', temp: 11 }, { time: '1PM', temp: -31 }, { time: '2PM', temp: 3 },],
  Thursday: [{ time: '3PM', temp: 24 }, { time: '11PM', temp: 55 }, { time: '2PM', temp: 51 }, { time: '4PM', temp: -3 }, { time: '6PM', temp: 31 }, { time: '8PM', temp: 21 }, { time: '6PM', temp: 331 }],
  Friday: [{ time: '3PM', temp: 26 }, { time: '5PM', temp: 77 }, { time: '4AM', temp: 71 }, { time: '11PM', temp: 11 }, { time: '9AM', temp: 931 }, { time: '7PM', temp: 11 }, { time: '5PM', temp: 1 }],
  Saturday: [{ time: '1PM', temp: 2 }, { time: '6PM', temp: 19 }, { time: '2AM', temp: 11 }, { time: '3PM', temp: 100 }, { time: '8AM', temp: 111 }, { time: '9PM', temp: 91 }, { time: '6PM', temp: -31 }],
  Sunday: [{ time: '6AM', temp: 20 }, { time: '1PM', temp: 1 }, { time: '9PM', temp: 101 }, { time: '9PM', temp: 34 }, { time: '5AM', temp: 21 }, { time: '6PM', temp: 31 }, { time: '6PM', temp: 31 }],
};
  

const currentHourly = hourlyData[selectedDate] || [];
  

  useEffect(() => {
    if (visibleCount < currentHourly.length) {
      const timer = setTimeout(() => {
        setVisibleCount(visibleCount + 1);
      }, 100); // 700ms delay between each timebox
      return () => clearTimeout(timer);
    }
  }, [visibleCount, currentHourly.length, selectedDate]);

  useEffect(() => {
    setVisibleCount(1); // Reset when date changes
  }, [selectedDate]);



  return (
    <div className="bottom">
        <div className="bottom_left">

            <div className="bottom_left-up">
                <div className="left-side"><bold>Berlin,Germany </bold><br />
              {selectedDate} , Aug 5, 2025</div>
                <div className="right-side"><img src={sun} alt="Shoe" width={100} height={100} />20</div>
            </div>

            <div className="bottom_left-middle">
               <div className="box">
                <div className="box1">
                    Feels like  <br/>
                   <span>18</span>
                </div>
                  <div className="box2">
                    Humidity <br/>
                  <span>46%</span>
                </div>
                 <div className="box3">
                    Wind  <br/>
                    <span>146km/h</span>
                </div>
                 <div className="box4">
                    Precipitation  <br/>
                    <span>0mmm</span>
                </div>
              
                </div>    
            </div>

        <div className="bottom_left-down">
          <div className="words">Daily Forecast</div>
        <div className="weather">
          <div className="hook0">
            <div className="up">
           Tue
            </div>
            <div className="middle"><img src={rain} alt="Shoe" width={50} height={50} /></div>
            <div className="down"><span>20</span>    14</div>
          </div>

           <div className="hook1">
            <div className="up">
           Wed
            </div>
            <div className="middle"><img src={drizzle} alt="Shoe" width={50} height={50} /></div>
            <div className="down"><span>21</span> 15</div>
          </div>

           <div className="hook2">
            <div className="up">
           Thur
            </div>
            <div className="middle"><img src={sun} alt="Shoe" width={50} height={50} /></div>
            <div className="down"><span>24</span> 14</div>
          </div>

           <div className="hook3">
            <div className="up">
           Fri
            </div>
            <div className="middle"><img src={cloudy} alt="Shoe" width={50} height={50} /></div>
            <div className="down"><span>25</span> 13</div>
          </div>

           <div className="hook4">
            <div className="up">
           Sat
            </div>
            <div className="middle"><img src={storm} alt="Shoe" width={50} height={50} /></div>
            <div className="down"><span>35</span> 15</div>
          </div>

           <div className="hook5">
            <div className="up">
           Sun
            </div>
            <div className="middle"><img src={fog} alt="Shoe" width={50} height={50} /></div>
            <div className="down"><span>24</span> 15</div>
          </div>

           <div className="hook6">
            <div className="up">
           Mon
            </div>
            <div className="middle"><img src={snowy} alt="Shoe" width={50} height={50} /></div>
            <div className="down"><span>22</span> 13</div>
          </div>

        

        </div>


        </div>




        </div>
        <div className="bottom_right">
            <div className="forecast">
                <div className="hourly">Hourly forecast</div>
                <div className="date">
                  
                   <select value={selectedDate} onChange={handleDateChange} style={{marginRight:'-400px', right:"400px"}}
                   className='custom-select'>
              <option value="Monday">Monday</option>
              <option value="Tuesday">Tuesday</option>
              <option value="Wednesday">Wednesday</option>
              <option value="Thursday">Thursday</option>
              <option value="Friday">Friday</option>
              <option value="Saturday">Saturday</option>
              <option value="Sunday">Sunday</option>
            </select>
                  
                </div>
           
           
            </div>

        <div className="time_box">
               {currentHourly.slice(0, visibleCount).map((hour, idx) => (
            <div key={idx} className={`time-box${String.fromCharCode(97 + idx)}`}>
              <div className={`time-box${idx + 1}`}>
                <img src={cast} alt="Shoe" width={40} height={40} />
                <div className="time1">{hour.time}</div>
                <div className="temp1">{hour.temp}</div>
                
              </div>
            </div>
          ))}
        </div>





        </div>
    </div>
  )
}

export default bottom