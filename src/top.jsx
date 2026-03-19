import React,{useState} from 'react';
import image from './assets/logo.svg'
import search from './assets/icon-search.svg'
import settings from './assets/icon-units.svg'
import down from './assets/icon-dropdown.svg'
import Select from 'react-select'; 


const options = [
  { value: 'Berlin', label: 'Berlin' },
  { value: 'London', label: 'London' },
  { value: 'Paris', label: 'Paris' },
  { value: 'New York', label: 'New York' },
  { value: 'Tokyo', label: 'Tokyo' }
];

const top = () => {

      const [showOptions, setShowOptions] = useState(false);

  const handleSettingsClick = () => {
    setShowOptions(!showOptions);
  };

  const [selectedOption, setSelectedOption] = useState(null);

  const handleSearch = () => {
    alert(`Searching for: ${selectedOption ? selectedOption.value : ''}`);
  };

  return (
    <div className="top">
        <div className="top_up">
            <div className="top_up-left">  <img src={image} alt="Shoe" style={{ width: '150px' }}  />
            </div>
            <div className="top_up-right"><img 
            src={settings} alt="Units" style={{ width: '18px', cursor:'pointer' }} 
            onClick={handleSettingsClick} />Units 
            <img src={down} alt="Dropdown" style={{ width: '18px' }} 
             />
             {showOptions && (
            <div
              style={{
                position: 'absolute',
                top: '65px',
                right: '120px',
                background: 'rgba(133, 126, 126, 0.212)',
                color: 'white',
                borderRadius: '10px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                padding: '10px',
                zIndex: '100',
                width:'190px',
                transition:'0.3s',
                
              }}

       
            >
              <div style={{ padding: '5px 10px', cursor: 'pointer' ,
                TransitionEvent:'0.3s'
              }}>Celsius</div>
              <div style={{ padding: '5px 10px', cursor: 'pointer' }}>Fahrenheit</div>
               <div style={{ padding: '5px 10px', cursor: 'pointer' }}>Degrees</div>
            </div>
          )}
           
            </div>
            
        </div>
        <div className="top_middle"><strong>
            How's the sky looking today?</strong></div>
        <div className="top_down">
           <div className="left" style={{ width: '380px' }}>
          <Select
            options={options}
            value={selectedOption}
            onChange={setSelectedOption}
            placeholder="Search for place"
            styles={{
              control: (provided) => ({
                ...provided,
                backgroundColor: 'rgba(181, 166, 166, 0.212)',
                color: 'white',
                borderRadius: '10px',
                height: '40px',
                border: 'none'
              }),
              singleValue: (provided) => ({
                ...provided,
                color: 'white'
              }),
              input: (provided) => ({
                ...provided,
                color: 'white'
              }),
              menu: (provided) => ({
                ...provided,
                backgroundColor: '#222',
                color: 'white',
                borderRadius:'10px'
              }),
              option: (provided, state) => ({
                ...provided,
                backgroundColor: state.isFocused ? '#444' : '#222',
                color: 'white',
                borderRadius:'10px'
              })
            }}
          />
        </div>
        <button onClick={handleSearch} className="search-btn">search</button>
      </div>
    </div>
  );
};

export default top;
// filepath: c:\Users\Ebuka\Documents\CODING\weather-app\src\top.jsx
          