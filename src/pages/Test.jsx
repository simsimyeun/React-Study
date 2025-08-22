import React from 'react';

export default function Test() {
    // console.log(test);
        const [value, setValue] = useState()
        const [num1, setNum1] = useState(['배','영','은'])
        // let num = 1;
    
        const numAdd = () => {
            // num++;
            // console.log(num);
            // setNum1(num1 + 1)
            
        }
    return(
        <>
            {/* {num} */}
            {/* {num1} */}
            {/* <input type="text" onChange={(e)=> setValue(e.target.value)}/>
            <button onClick={()=>setNum1([value, ...num1])}>추가</button>
            <button onClick={()=>setNum1(num1.filter((_, idx) => idx !== num1.length - 1))}>제거</button>
            <br/>
            {num1.map((data)=> 
                <div key={data}>
                    <input type="text" />
                    <li>{data}</li>
                </div>
            )} */}
            {/* <button onClick={numAdd}>증가</button> */}

            const [panel, setpanel] = useState(false);
            { panel && 
            // <div id="searchPanel" className={"utRr20 dyN bdX wFull txtC " + (panel ? 'active' : '')}>
            <div id="searchPanel" className={"utRr20 dyN bdX wFull txtC active"}>
                <input type="search" placeholder="Search" className="utRr20 mgn0A bdX" title="search"/>
                <input type="submit" value="searchKeyword" className="poA bdX txBg"/>
                <button className="closedBtn bdX txBg" onClick={()=>setPanel(prev => !prev)}>close</button>
            </div>
            }
            <li data-panel="searchPanel">
                <input type="button" defaultValue="search" className="txBg" onClick={()=>setPanel(prev => !prev)} />
            </li>
        </>
    )
}