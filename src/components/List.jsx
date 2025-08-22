import React from 'react';
import { Outlet, useLocation } from 'react-router';

const categoryInfo = {
    furniture : {
        sofa : {
            text : ['Sofa', 'Sectionals'],
            img : '../images/ban_list_01sofa.png'
        },
        seating: {
            text: ['Seating'],
            img: '../images/ban_list_02seating.png'
        },
        table: {
            text: ['Table'],
            img: '../images/ban_list_03tables.png'
        },
        storage: {
            text: ['Storage'],
            img: '../images/ban_list_04storage.png'
        },
        bed: {
            text: ['Bed', 'Cover'],
            img: '../images/ban_list_05bed.png'
        }
    },
    decor : {
      lighting : {
            text: ['Deco', 'Lighting'],
            img: '../images/ban_list_06lighting.png'
      },
      rug : {
            text: ['Deco', 'Rug'],
            img: '../images/ban_list_06rug.png'
      },
      tableTop : {
            text: ['Deco', 'Table Top'],
            img: '../images/ban_list_06tabletop.png'
      }
    },
    care : {
      cares : {
            text: ['Care'],
            img: '../images/ban_list_07care.png'
      }
    }
}

export default function List() {
    let { pathname } = useLocation()
    // const [category, subCategory] = pathname.split('/').slice(1)
    pathname = pathname.split('/').slice(1)
        console.log(pathname);
        // console.log(categoryInfo.pathname[0].name2);
        // console.log(categoryInfo[pathname[0]][pathname[1]].text);
    return (
         <>
            <section className="listContainer">
                <div className="utMm16 bdX">
                  <ol className="stepNav">
                    <li className="gs05 dyIB">
                        Home
                        {/* <Link to="/" className="gs05">Home</Link> */}
                    </li>
                    <li className="gs06 dyIB poR poSB">{pathname[0]}</li>
                    <li className="gs07 dyIB poR poSB">{pathname[1]}</li>
                  </ol>
                  {/* <a href="#howTo">Jump To All Products</a> */}
                </div>
                {/* <h2>{category[listName]}</h2> */}
                <div className="bdX">
                  <h2 className="pwbL72 gs09">
                    {categoryInfo[pathname[0]][pathname[1]].text.map((data, idx)=>
                        <>
                          {idx !== 0 && <img src="../images/bul_list_ban.png" alt="+" />}
                          {data}
                        </>
                    )}
                  </h2>
                  <img src={categoryInfo[pathname[0]][pathname[1]].img} alt={categoryInfo.text + "banner"} />
                </div>
            </section>
            <Outlet />
            <input type="button" defaultValue="top" className="dyB" />
        </>
        
        // <div>
        //     <h2></h2>
        //     <h2>{category[listName]}</h2>
        // </div>
    );
}

