import "./Sidebar.css";
import React from "react";
import { Link } from "react-router-dom"
import {
  LayoutDashboard,
  Package,
  TriangleAlert,
  ChartColumn,
  CalendarDays,
  Users,
  Settings,
  X,
  Layers,
  LucideArrowUpFromLine,
} from "lucide-react";

const Sidebar = ({isOpen , setIsOpen}) => {

  // console.log(isOpen);
  // const slide = () => {
  //   setIsOpen = false
  // }
  

  return (
    <aside 
          className= {
            // isOpen
            // ?"sidebar active"
            // :"sidebar"
            `sidebar ${isOpen ? "open" : "close"}`}
            >

     <div className="sidebar_top">
      
      <div className="sidebar__logo">

        <div className="logo__icon">
           <img src="https://www.shutterstock.com/image-vector/eco-friendly-shopping-flat-vector-260nw-2696388663.jpg" alt="#" />
        </div>

        <h1>Fresh <span id="alert-black">Alert</span></h1>
    
      </div>
      
      {/* <button className="close-btn"
                         onClick={() => setIsOpen(false)} > <X size = {22}/>
      </button> */}
      </div>
      <nav>

        <ul className="sidebar__menu">

          <li className="active"><Link to="/" className="link" >

            <LayoutDashboard size={20} />

            <span>Dashboard</span></Link>

          </li>

          <li><Link to="/products" className="link">

            <Package size={20} />

            <span> Products</span></Link>

          </li>

          <li><Link to="/Alert" className="link">

            <TriangleAlert size={20} />

            <span>Alerts</span></Link>

          </li>
          <li><Link to="/calendar" className="link">

            <CalendarDays size={20} />

            <span>Calendar</span></Link>

          </li>

          <li><Link to="/reports" className="link">

            <ChartColumn size={20} />

            <span>Reports</span> </Link>

          </li>

           <li><Link to="/categories" className="link">

            <Layers size={20} />

            <span>Categories</span></Link>

          </li>

           <li><Link to="/stock-bulk" className="link">

            <LucideArrowUpFromLine size={20} />

            <span>Stock (Bulk)</span></Link>

          </li>


          <li>

            <Users size={20} />

            <span>Suppliers</span>

          </li>

          <li>

            <Settings size={20} />

            <span>Settings</span>

          </li>

        </ul>

      </nav>

      <div className="user-account">
        <div className="badgeicon">
          <img src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxISEhUTExIWFhUXFxcVGBUXGRgWFxceGB0XGBgYGBgYHyggGB0lHRUXITEhJSkrLi4uGB8zODMtNygtLisBCgoKDg0OGxAQGi0lHyUtLy0vLS0tLS0rLS8tLS8tLS0tLS0tLS0tLS0tLS0tLS0tKy0tLS0tLS0tLS0tLS0tLf/AABEIAOAA4QMBIgACEQEDEQH/xAAbAAACAgMBAAAAAAAAAAAAAAAABgQFAQMHAv/EAEYQAAIAAwUEBgYGBwgDAQAAAAECAAMRBAUSITEGQVFhEyIycYGRI0JSobHBBxRictHwM0NTgpKi4RUWJHOywuLxNGOjRP/EABkBAAMBAQEAAAAAAAAAAAAAAAACAwEEBf/EACgRAAMAAgIBAwQCAwEAAAAAAAABAgMREiExBEFREyIygUJhFHHBM//aAAwDAQACEQMRAD8A4rBBBClAggggAIIIIACCMqpJoASToBmTEiVZCdcvjGgRo2pIY8u+GLZSSotMsUFDirXOvVbWH8yE9hf4RAQy5/pvWjnuy+z8u0M4mM1FANFoK1J1JB4Q4WfZiyJpIU83q/8AqNIkXxsxa7Qsv6tJI6xxPUSlApqWNKjurEYbFCWK2q95UsjtJKxziOVQy5/uwCcLzfcnpfAtbXWdJc9VRFQdGuSgKNX3CKWsdJslquiQhUzrXaDUnF0aA7sh0gGWXvjdZr0u2YcrPaqe0fq9PhG6ZaJyJcUt/s03H/40nL9WvwEb7RZJbA4paHI6qD8RFfPsd2zHYrNvEVNSEaz4F5DKnhG2XcV3H/8AZeCn7fRsviEFTBol/g5G9nNRKQgZCN93XSJ01ZYfDirnTFSgLaZcI7Cl1WR/0VqkE8Ji9Ef5hEHajZq0JZpjS5OM0BDSBjPaFaYBi0rujB6vIunDRza8Nj7VLqVUTF4oc/4Tn5VihmSypIYEEagggjvBi5a1TQSpmOCMiCzAjkRWoi42ZsiWlpizx0gCChYkkZ7m1HhAa6qJ3XYmQQ4XxsQy1aztjH7NqBvBtD408YUpsplYqylWGRUihHeDGDRkm10zxBBBAOEEEEABBBBAAQQQQAEEEEABBBBAARMuywGc+HGiDe7sFA8+0eQ90WmzGzbWk43qskHXe9Ny8uJ/I83nJVJ0xFACq7AAbgCQI0Tmm3K8jZdVksVnQiXNltMIIxl0Lmo0GeQ5D3wrSbotLEKtnnFjkAJbk+VIuNmdk51oAtDlZFlQhmtE3qrQHMSxq53cK765Q9WvaxEQrYlMtDUme49K44ivZHfnyBgDDgvl09/LYvXNsotiZLReNoWRQErZkpMntUUzC1CDPnzIibatu6HBYbKks6CZNHSTe8Ami+bCEu3Wpprs7Ekk6k1PiTrE+6JYVWmHn5DX88obRecM1f8A0tbfes4ritM95rHcT1a8FQdUd9IXbVamc1Om4bhHi02guxY+A4DhGqGKXe+l4JNnRAMczMblGrc+QibLlzJwzOCXuA3xpu2x4zibsjQcafIRaWi0KgqxpwG/wEZsrjj7dvpHiXd8tfVrzJMb8KryHM/jFNaL1duz1R7/AOkQWYnMkk884DXlmfxQy9Ontr5iJVhvF5ZrJnFT9hqV7wMj4woy0qdQOZ/pEpLIn7Zfz30g0Ysrr2HqdfyWhcFus0u0rpjpgmrzV1pQ91O+M3LstZi7zLDOYkqK2edQOudeo+jDdnX70K9mlTF/WB15j4EGJaTGU1VirDRgaEfnhCszJ6eckta0W1stSSXMua6y3GqOwVh4HOnOE/a2zG0TVaUpmqEC45YxgGrGlVqK0Iy5w5/20loUSrwkraJegcDDOl/aRxTyy8dI9WHZwWaUzSZvT2dnLLMAoyVCjDNG5hTWgHIVpGHl5PTV6f712chtl2TpQq8p1XTEVYDzIyiHHaZiKylWAZSKEEVBHAiOU39YBKnTFQdRWoBrQd51EAYc/wBTporIIIIw6AggggAIIIIACCCCAAiwuazymmAzywljMhRUv9nkOJ5eXq4Lpa1TQgqFGbt7I/E6D+kXm1chZc5UQUVZSAAbhV40m7TrgMCbUWVQFXEABQAJQADQAbo9WTZuzhWvC3uRZ5jdJIkJlMtGLrAEHsrQjQ761A10bHbMS+j+v21f8OD6KTvtLbsv2eX71PZHWhbW3pNtNoMyYdwCqOyi+yo3D4xqQ2L0yndLwetoto5ttdQ9ElJQS5CZS5Y0FANTTKvlQZRm9pmGXQbyB4fkRRExa2x8chW4EV+EMzsxvU0kVZi1tz4JSS95GfxPvMVajMCJV5PimkDd1QO7+sDFl6lkWN1jkF2C7tSeAjddt1Tp59GlRvY5KPH5CsNN1bF2g4gGCAmhmsDu1wJqc65mg3xjtIIjb2/BR223iWMCajLkv9YqHck1JqY6rd/0e2RB6QvNPNiq+SUPmTHnaKw2OxrLZbFIcMxUhlBOlQQSDw98T+rO9IelVM5VBWLu3BJjs3RpLrostQqruoBGmxXE86YJcrNjx0FNSTuEU5IV4qRVRukWgLqit3ipi7vfYu12cFigmIPWlmtO9SA3kDC7Gpp+BO5ZaSLzQfq8P3af0ixkT1fsmvx8oWo2ygwXGpoVNCe/T5wNFYzV7jGphj2JSd0xeWxEtR6Ter8EI0JPuFeMKNitmMZ5HfwPMQ4bE3v0TmS56kzNeTgf7gKd6jjEcjal6LU9z0W1+3amBp8hWOAYpkhRiYDeyDUjkPDhHL7Vck20O06XgwTOstSQaEDUUyjqtttWCcjS2o1d3wPKMX9dalPrElQo/WINFJ9cDhXXz4wmPLy6fk8rPheLd40cRvnZqfIXpCFKVzwmuGu85aRRx2iYoZSCAQQQQcwQdQRHG5srDTgYqTwZXaezXBBBAdAQQQQAEAgiZY7KcPSEdXEUB+0ACfIEecaAwXDfYssrAsgFias2OhY7vVyAGVPxhluG4UvSZ9ZnN0UmWKTQMxhSppjyILVI0yANIR5ElnZURcTuwRVG9mICjxJEdyu66ZVjkJYgcQXrz3/aTDQ+QyoOAXgYW7ULbFnAne15F7ay9UnhAqYcOUpdAksZUpzoMuX2YUbxkiYmJcyM+8bxEraS3YzMmKMIZsIHsqMgORoM+ZMUVlmTEqy1oNfZ/wC4Maetne2pXFkaJNmtFFZD2WHkRoY8z5it1gMJ3jceY4d0MOxl0ByZ7iqqaIDoWGp8Pj3RSqSWyUp8tIxdGyruvSTDgyqiesTuxeyK0y17oYLo2bRARTHMftMMtdVU+qNxOucXMmUzthXX4czF/ZLMssUGu87zHNWRnQomSPd11pLAyGQoABRV7hFiTHmsERb2aZrFBtHcUy2OgxiWiKaGmIszcqigAUZ8zF9WEe/dq50ufOlyiuEEKCRUqQAGw58a67xDRvfRgpTpZVmU0qrFTTSqkg05ZRJuq9JlmcvKIqVK9YVFDQ/IRCBjY1mcKJhRghNA1CFJ4A6HQ+UdI50e779sz2ZBOny2LJ6RXpUk9oFeFd1NI5vtRYrMJhayMzIallINFP2CcyO/Tid3iACuVK7qRkri9iPGn5KaUKmnHLx3e+Jtz0JdToy/D/uN1+3FPshVpiYVbsmoIqM8NQcj3xrsQwzzTQgkdxowiu9ojC1Rm7mwu0puJp3jh3iLUYgFbQ6qean4g0NOYimvZSswOMq5+I/Iht2UWTaQ0qY2EzAGltwcChHfplvoRvieR6WysvW5LObaFZ5bDRgrd1c/nDbYrWqjUEUoQaUIOoMQbHcEpZUtXpjVFDEHKoABpyrA92S9zHzjzXaXgxLYo7a2lrFMUpKD2ebXo5mIih9aW2R6w1GeY7jRdmbEKVp055dQeHrR1MXDKnyZtmmNVJmY4o47MxeYy76U0hbnyWRmRhRlJBHMR34sqyTtHkeph4H9nWzi1pkNLdkcUZSVI5j5Rqh2+kG6uzaVHBJn+xv9v8MJMUK475zsIIIICgQ7bK2VZ6GTNFUlUZQKqauWxEkZnTfCfZVqw5Zw7bCnrTu5Pi8aRz9Q2OezNw2Wy9JbujzkAiXVmIMxhhGp4N/NXdEGXf7MSXPWJJJ4k5mLDbQtLlWeyLqB0037zVCg9wxfywnTrGy5xK+LemdHp1Uwn7kq9Aswng5qQOIzJ8fzrFDeNpxHCvZXIc+cWUlTmTvFB+fzpFNKlVrXQIW+Q98UjwdNU3K/s8yZZdgqipYhQOZyEdSsFkEtElIK0AUczvPic4RtjbLjtAY6Ipbx0Hxr4R1G5rPq57l+ZieavYfCtLZPsNlEtabzqfl3RIjFYI5yhmCsYrBGAZhNtmyiTLThSqSlUGa5JZmdiWIFfWoQSdBUZQ4xhkBBFMjWvOusNLaMOcbP7OTJ7K5WkjECS2WNQdFG8HjkM4d78ur6yiSsWBAwZqDM4QQFXcNdeWmeWq8tpLJZurMnKpGWBasRwGFQaeMRJG3NgY06fD95WUedKQzdPszaI1o2GlM4wzGRAMx22Y8anJff4RTbR7LizJ0iTSwqBhK9bvquWXOkPljt0qcKypiOOKsG+ESAYFdLyacxvHaXp7HMkT1xNQFJgpqpBBYHupUbicoXbHmZTcmQ+ANPdDvtzcdPTypahaHpMNa19orpTiR48YSLmbJl4Go+EdENNdC6XJHu9BiQn2WHkQPxiHd9swZHsnPuPERObrNOX7IPu/6ilBh0TyPVckPt37SvhAZukX2gesO/j40PfE/+3k9vzqD5GObKzKciQRFjYTMfrMxwjdpiPDKI3gljK99D9de0VZlM6AVqcu4U14+UR/pDtk0ypdts7DDi6GeMIOFv1b9xHV78MKqzXU95rDJsz6fprHM7FqlMgJ9WYtWlt4EedIXHCh9EMyVrTQoWO9J1qcWeawMuZVWooB0JBBHAgGFC0yGluyN2lYqe8GkMmzqMtrlqwoys6su8EK4I8CCIx9IFhwWgTBpNWp+8lAfdh98XONNTk4r3QrwQQRhYe/o+sCmVMmMoOJwoxAHJRurzY+UMC2DHbbDKl9QPPq+Hq4llgTGBpSoKowz4xC2XnyZdllKZqA4cRBZQasS2efOGS4ZiF5loR1boLPOIwkGjzMKpWmlQHg8HDO6z/sJ04T7ROmnMM5C/dXqr7gI13tZx0ekeLol0UROvYdSPMp7rZ78rUlILIn1aYT7Joefq++kKL5rNI3sqDuBAhnvW1hZQlg/abkFzAPeaHwigsUustObYj4En5CO3DvWxeO+i72Gs/wCmprjWWPCv4x0yUgUBRoBSET6OZdXnD2ZhbzApD1OmqilmIVVBJYmgAGZJMJlf3DT1Oj3WKG1bYWRH6NWaa/CUpme8a+EaJsideHaLSbIdFHVmzxxb9mh4aka0jbLsZsowypay04oNfvMesT3mMSXuHb8FxYbZ0or0cxOUxcBPgYkRQ2a8HU1JLDeCfhwi7kTldcSmo/OR5wrQ2tGyPE6WGUqa0IoaEqfAjMeEeoIwwqZ122azrVLPKDHQ4FJrvJJzMV4bkDyIBHkRE+8FaZNwLuHgK5k/CJ9lsSJuqeJ+XCH2akkitOzVmcB2kLLme3KJlMPFCI3yrPaJPZmdOnszKLNH3ZgoG7mA+9FnBC8mLpHiVODjTkVYUI5EfkGONTZIlW2dLUUUTJigcAGJA8o7OVFa0z0rvjjt9Gl4zzwmTD7iYth8sWvKItkmVtD+I8iPwisnLRiOBI8olXW1ZteIYxYX3s9NlSUtVQUmHTRkqThrxBA15x0b0yVdxv8As1ybsM+aKUAYKSa8f+ofrtuKzy0zOJqUroByUbh74SLltQAQ+z1W7uPwPhD5ZloI4/U5KXRVSvPyUtvu9BNAGhi9s11hMMxe0hDDvBr8oqbW/p1hol/o4g7ekClCtt/Zkl/WHRQpak1XAAb0mFiQRnqxjld4zndRidmoajExalct8da2569jlsM2ZGkhRmSZb1AA1JwtXLhHL5t2zip9DM0PqN+EejL2tnlRKiqT+SjgjGIcYICxaquQh/2CIW77cw1aZZ0rvoMTU9584XP7rWngn8UNmzl2zJF32gTAKtaJRFDX1GjL/FhjyRVJJlhZJhWWGCM/2VpXwqRFXel+PMqgXowNa5v41Aw/nOL+6F6gjxfcpWSrKDTQkZjuO6OCalV2j0l4OeXjbBTCprXtH+u8x6uedUMvDMfP884cLDs1JnCrAjmKH/UDCpe0lbPaiqdhThqaVO5q0518o7YyTXSJ7arkNH0ZT6zZw3vLlv4qWVveRDhPs/TvRv0KN2f2rrx+wp3b2HBc+abK2v6vb5YPZZinhM0/mweUdbiWXqtjT30ZjBFddII0TZ5FTQADV3OFfxPu74kMV1su1gaoKrw3j8REayWkymrTL1l+feI3naGzGqfXJWMmgIpTuFag+cSugE0dY1O5hQ/zLke4gGH79zeSZYK1RUaHOsZiLd0pkTA3qkgHiNR8aeESYQwjPMCFiqksSKnQchXf3AGPM61qg9LOlyzrQlRT+I5xstY6pIFTSg1yrvoMz3DM6b4UJew3TzGn2p2BY5SkK1UbgzUpWm5RQcTDJL3MbfsMcm95LGi2qQ3LEtfMN8osUc0qR/CS1e7KFh/o/sJFMMwcw5r76iIZ2JmSGD2S0uCDXopjMqtyLS6U8o3UvwzN18DrLcHMH88+EcLvW19JaJ0waO8wjuYmnuMdOvu+3k2KY7q0uaR0So2EkM1RVXXJ1Aq1eXGOSj4RbDOtsnlfgsbkszMxCjrHqjhU5/KOh7XyU/styOElqnU0ZBuyGWVBlFPsdcj9B04AJNQq7+BatfCnI+Nvt5aFl3eZYOrJJHMoQW90sxl1ukMlqDm9nkTpbD0T57sLZg+EOl0yrZgAPo03YwGYDgAPmY0XXMxJIr7Ce4U+UNLjKIZsrfWgxrSKGcvpl36Z8eeUNkoVlwrzR6YCGqSPRxCvCHXli5fTegs49m3Gnc1nm/NY8CNd+Nhk9IexKtMt240Mq0JkN+bLFSNqbN7TfwGPQxfgjxPWxVZekJP93O+Mwz/23Zfab+ExmKGcsnwxnMTJg/wMz/PT/S34wjJtlkPQbh6//GGjZ6+xarDbBgwtKaQ9MWKocla6DTCYS19rD02K4yJtFndI6gjF79gxi5m6ojF8nqGPN9z3f4kO7LWwAAigWy45jzmzKu9ObFiSfD58ovLu7MabfLCoQooCS3ixLH3kw8202hePQn3spVlYZEEivAqcjHYrlvAWiRLnD11BI4HRh4EGOQ3u3UHNyfj+MNf0XXp+kszH/wBifBx/pPnHZkncbF3q9DNf9/CyIWZcbsQsuUupJrhxHnQ6cMqwt/3attvImWyb0SarJUVK/u1op5mphy/s5TN6ZgCy5J9mtMTfeNAK7gABvrLiKrXgbjvyKifR7YwKHpSeJcA+QFIurmuo2cYFms6AUUP2hyqMiP3QeZixjMY7b8mqUvAVgikvBZxnLQHtCnCm/wAYu4xjBBGIKxgBGYxSCkACJtRZptunqq1Wzy6gP+1Y9pkXeB2Q2mpFaxDmXAsyellQYZUqjz2r6xFQrNvYLnyxR0B5NAzLTHSmI507hwHAa++IVhu7oVJoWoC5GrOxqc+J+JPIRVWJxQWZASDJAXFlUZYUwqFPAt1BQbsWehiFekqXOxIVBlqDKA55YzXjUAV1BQxuN+MbMkwp0c2bUKhzIoSMeYBoBnmNSBviPIWkukSt6NXYuWOR0TS5da4RSvGlae6GhTUQtTT6cQwyjlCWZJU2h8M9TDCbx6uQhbtlDNEWigBYSnrQJFVtFMxWC1H/ANkr4TI5iI6he8sGxdFobRa+jB1oElM5am/PLUawtDYz/wB/8n/KPRxfgjzc2WYyPkKlYI8Vl/tfd/WCKByQSDVR3fCH76KZfSG3Sf2lnoPvKWK/EwvbFXbItEtxMBLow0YjqsMshzDQx2S0Jddps82WMKPMCzcRJ6mjEV0oHY+EHlaEeZc+C8jJcw6o7o138erFi9l6GdMl7lY07jmvuIisv/smPM1qtHrfxI12UwCI9+zsK665Dv8Azn4Rvu0dUR7vNAVrSN8UG+hWFzTrSyrLWigHrtkv4nTdE5ru6C32VLKTi6NHJNSSazOkxAaZAggaQ03OVCipiFLwy7ROtD19IDKXDTHLWgGNTpiJzpwpvqI6Fmben4Ec77HGzzg6q66MK8xyPMaeEbIW9mbwQESRNMzGC6swZTiBONetvIAYZk9uGWJtaZRPZiMxiNc6eilQzAFjhUHVjrRRqTQHIRhpi1I7LRHwNqCQGHcQd3dQ84yAWClgVORIBOvCo1HxjcspzpLbxAX/AFERuWwTD7I8ST5AfOH4U/YR3K9yPBEg2RQaNOAPAYV+JMQNoBglhZTzOlm9WWwUMq8XY4aAAVOetKb436VGfVn2N8EG6AQhQIobNfbTQzyihQuwVjU5KcGlQM8JatfW0iJt/fnQSDKQ+kmgrl6q+sa8SDQd9d0KOxbzZheQs0oiq044VDPlhBVKkDOtdd3nRYnU7RKsiT0XSuWmqzsWJC1J4U0FNByEMlEwZV/PxhTuuThWTNLMekExSCagFClKbxkwyPfXOgYXtqBaARLItPRq/spJir02ZOv53QwSsGHU/nwhbmTAZ2UX8jswlmyVc8IZ4zP58ItJ1MPP+v4RTV9PF4JBcqo1YgDxyhaXg2Rc2jnUtF3SK5hJs9h/nFwh78Mr3xvvKf0cmY/sozeQNIxt3IlrPm2lO3JCy0NSVAQCXTDodW84Qr22inzJTS2ZaNQGigGmuvhHpytJI8PLP18nJeBX6OCNkEB16QxbCW3o7SEOk1SniOsvwI/ehh28HUld7fARz5GIIIJBBBBGRBGhB3Q9bGv05mdLWYAEIEw46E4q0xVpp7o05ssca+p8HQrmtX1mx2W01q2DoJp345VVxH7wFe4iK/aA9WLLZVkQvZ8Kok7MUAUCYKYTlxoB4LFbtGpAIIoQaEd2UcWaNXv5PR9LmWTH/ojXYeqI2Xk3UjRdxoogvZupE9fcdH8TxYiaCPF6TQq5mlco2WHsCJdglI09MSBqY2UHTEFbDlQg9xFIJW70Y+p2U93zQ6hFLK4JdJgHZZTkRx7QqOBIOsO1wXyJ4KOAs9O2nHg6cUPHdoYXrBKmLZJazAQVmuozGQocuNMSzCKZaxpvBQAJgYo6dZZgyZePeOIORi1pTWglj7Ee3WRZqgEkFWDo47SMuasvMeRBIORhZ2b24lTqJPpLmaYtJb+PqHkfOG6FacsdNUiSlt6oEwuCBQlAKNzyGJe4QJbJHszG++kw++ZEeK60/Wa9XDSuRWlfEP8AKKLLRJ4JLlredJaBebU9yr+MRQDqxLMdWOp5ZZAchlGqxpMA9I+IngAAOWQFe+N0JVtjzEz4CIt5W5ZS1ObeqvH8BGi974WRRAMc5+xLGvNmPqIN58BUxRT8TMpc4iTVjpUjQAblGeXzNYFPyN5KDb5DhkOxqWM0k8adH+fKJuxfQEsZKTUcyXxVqQ3Wl0AbRlGbUFK0ocsi03hIlVkiYisVVqVXEQepmBQnjG+71xT5Yw06rAV+/JLZD7IbzjojuUc2WtU0Lt6WISfq0sUoFm041JlsR3dYN+8YCoAj1trLBnWEV62b05MgBP8A8ffGLSuUcvqF9xTF2iokn0philHqwuyF9LDEg6kSspJT/roa7qbAHnnSUpI5u2SDzhU/XRE+kq92ldFYpblWT008qSDjcdSWSD6qGpH2lMVxRypf0Ry01DS8s97R/wDjTSdaDPxEcvtr5gcIYLot7dMvTTHaWMRdXZmUgKxzUmh0hctc/pHZ6AYmJwigAroABwGUdx5uGHG5/ZpgggjC4Q1/R/bkSZMR2C41BUkgDq1qKnfQ18DCpGQaQC3PKXJ2MW2WDUTUBG8Ov4xb7Rutpsy2tCGzCTsJBAcUFctK1HmI4tKYMKx0j6Obd0Uhgy4pTsyzE9pSBpzFcoy4VLRLGv8AHfLfT6N9hHVEeLz7MWNuu36u4AOKWwxS39pTpXmK0P8AWK69m6scLTVaPWTTnaNtlHUET7hl1tC8cLgd7DADzoWB8Ih2TsCJ1yzMNplHXtZe11SQK7swDX7MNj/NGX+JM2upLTFTszJr8Mj0tR/8h584WpF0zrbIWY8wS5bdYS5a4mIrkWZmA50hk2pQuJYalMU6tMq9IS1KcqsPGM7IycVhl07UrFJdectiK+Iwnxjq0ufZzttR0UNj2OsqEGY01/ssCq+OFfnGbuadZRhkzw9C1JU09QgMQFU9pDSmeY5Q1gxmGpbFi+LKu7dtbO5wTq2eYMiszTwcZedIY5bhgCCCDvBqD4xSXhZJbI2KWhypUqD8RHhLmkL+jTov8pmleYQgHxiTwr2KrP8AKL9jSpJoBmSdB3wpXvteWPRWFDOetDNAJlJzqB1vh36ROn3ZLKnFimZEgTHeYtRp1WJHuiZIUBVA0AFANIJxJeQrPvwUV03Q6VZiWmuazJrnNuQ1IA3DKLRLvFasxJHDqj3Z7hv3RMjEV4om8tNaMKoGgA+ffHoS5kufKYHDWXNNKVOsoA56HMxaWC76dZ9dy8O/nEPaGTammSzZ5aN1XVmdqBalCMq1NaHThGomhX2lk/4uzsSxpKmjMk0oyUpX7zRstAyjRfci0Sp8rpz0hZDTopbFJeYyJArnTfwMbzOU9WoxAVwnJhzwnOOT1Cbs68OuJVSx6WL1skillD00MEuzYxSoVQCzO2SoozZmO4ARGltpIrL6ZXXcqS3a1TSAksgIGIAmTKVVc9wHWPcI5jbVtM6Y82ZLmNMmMXY4GzJzNMshuA3AARb7ZbRi1zESSGWzScpatQFiT15zCmTNlkdAN1SIa7xtqyZbzX7KivMncBzJyjvxzxWjyfUZ6V9e5yq8QydRlKk5kMCDTdkYgRIvC2NOmPNftMa93ADkBQeER4cot67CCCCMNCCCCADbZ5uE8jr+MdAui3y7JLEuc1GPpBhBcFW7JDKCM6GOdRKkWo5BjUAUFdwqTTuqT5xpPJj5rT8HXLs20sbL9XnzG6JiML4W9ExPaqRkuZr/ANwbR3e8klHHNWHZYbiDHLjHWNm7ZLaxSZE9S0ro5ZVh25RwjNeI5RPJjVd+48ZVgSlvojWTsCN0q3S5E1Jkw0UYhkKkkg0ESrZdbyMOYeW3YmL2WHyPKKe/GCpUkADOpypHLO5s73qo6J9u2gWeVUIyrUlS3aY6UVBUnIk5Viz2G6RLVaJZRlR5cueAyspDEtLJowBFQn8sWexV1CXKE5lpMmAUJHWVPVGfZrmx7xXSLxLMBNeZvZETwQzGHvmGOrW3yZy1fXFEW33dXrJrvXj3c4qoZ4hW2wB8xk3Hce/8YYnsoLZ+jf7rfAxovG9Ek61JIrQUFBuqTpE6bKKkqwoYS9p5bBpcw9lpaZ7qgZjyI98NrZXDKqtUMt23mk8EAUIGmRy0qCIl2c9Rfuj4CFXY2SxmtM9UKVruJJBpz0Puhyuuws6JXIYVz45DSB9BmmZvSPEtCxooqYuLFYQmZzbjw7vxjfZ5CoKKPHee+NsKSCCMMaZnSIotDTP0fZ/aEZfuD1u/TvgMJATrFuIUeRY/7orNo7iS1ywpJSYpxS5o7SN81OhXf5RaSpYUUFe8mpPMmMdKBiJICoKs5NFXeak6UGZPOA057Y7ltS2hUmSjibIMgLS254h2Rvo1DEXbO2TJ0n6tYwDKYgzZ2IDpqaIg16MHOvrU4dqv27+kR55aRY2KSM1eaMnnVyNK5onkTyGR3bPj/DSfuLCzjSeyfqfUXMrQojZi0jPCuWfaWIO11/8A1lwss+hXMbsR9og99B48YtNs9owa2eSctJjjfxQH4nw4wlxQTGqrVX+ggggjC4QQQQAEEEEABBBBABOuyYpYJMfApyx4cWHvFRl8IcU2lEgCSJeMSwJeMMAGw5YgKGgNK6mECN0ieV5jh+EaTvGr/I6Xdf0hsno+gxy3IBls9VzOo6tVPMR0W6bBd86hSQhmLnhmjG4pvDPXEOYjgNhmBnQj2l+IjqeYNQSCDUEZEcwd0Y0SyZPo6U+DoNntNZkxDqpy7qA/OPdqswcUqynUMpIIPePhCXadsXs8vpJssTgmHOuCZQkL2hkcjoRnTWLu4dtbDa6LLnYJh/VTqS3rwU1wv+6TBorGRWtolG1zpOUwdINzCisf9pP8MSpF4ymyxUPBuqfCuvhWJkyVuYecVtpuoHsmnI5iMKE95YbUAjnFXIutGlqBllSmoyy0PdEM2V5RyxJ90kL5DqnyjXZLVOGKk1sOJqAhD97PDXtYo0C4st2KuufAUoB4RusB6g5M6/wsyj4RUteE0CvSUp9lfmI1SDNIpjc1qxAOHNiWPYAOpMADBOmqgqzADmaRBe88RwykLnieqv4+4DnGqzXPnibI+ZPe0WsiQFFFHlGGEJLCXznNizqEGSDw3+NYngRFtl5SZX6SYAfZHWbyGnjCPtzt3OlSwLKollmw9I4DOMiaqM1U5b6xovOd62OG0N/WexS8domYa1wSxnMf7i/M0A3kRzS9b4nXrLKo/wBXs4YjoQMZmEUbFMeoLdodXSueeRhAtdpea5mTHZ3bV3JZj4n4Q07LWyXJsrvMcKomHM7+qmQGpPIRuhM7qZ3Pk1f3MP7cfwf8oqr22lKSvqskiiDAZwPbA9gerXjU8o0bRbVTLRVJdUlbx6z/AHiNB9keNYXYBYiq7yBBBBGHQEEEEABBBBAAQQQQAEEEEABBBBAB6lzCpDKaEGoPdDLK22tPrYO/D8c4WII0WomvKHi7r3mWt1kTcJlvWuEUPVBYUNcs1EW7bKWY+q38RjmtmtDy2DoxVhoQaGGWwbcTlymoswcR1G92R8hAc+TFa/8AMabffVpu6Wgs8+ZQnDhmMZqqAKgKr1C+EFi+lm2L+lkyJo5BpTfxAkfywtbQbSSbTLQKGVgxJDAcNxBMUquDoRAVwp8fu8ncrk2+l2iVjNmZTUqVxhhlQ5EqKjPhGwX5Z6AdA/fiAJrmSaDjCFsWP8Of8xvgsXwEYcuTPc00meLw+kCyI0yUbNPNKpUOndUZRIl/SzZxktjmip0xoB40Ecyvz/yJ332iJJ7S94+IjTtT3Ozudo2smepLRe+rn5D3Qs7TX5auiaZ9YmVShCAhZeZC0ZUAxijHJic6GMWq3SZfbmov3mUfEwt7R7S2ZpLy0cuxoOqDTIg6mg3boDgisl0vOivG1Np+x/D/AFiZYLYLZiFqKhJYDgg9HQmozJPCEx7Wdwp740OxOprAdjwzrroYb4ttiWq2dHdvbZiEHcNW9wheeYTqa/Lu4R5ggHmdIIIIIwYIIIIACCCCAAggggA//9k=" alt="" />"
        </div>
        <div>
        <h1 id="fresh">Fresh Store</h1>
        <h3 id="owner">Owner</h3>
      </div></div>

    </aside>
  );
};

export default Sidebar;



 