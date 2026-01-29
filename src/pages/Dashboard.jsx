import React from 'react'
import Navbar from '../components/navbar/Navbar'
import Sidebar from '../components/sidebar/Sidebar'
import './Dashboard.css'
const Dashboard = () => {
    return (
        <div className='dashboard'>
            <Sidebar />
            <div className='dashboard-content'>
                <Navbar title='Dashboard' />
                <div className='main-content'>
                    <h3>WELCOME, ADMINISTRATION</h3>
                    <p>Here you can view your store information</p>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum reprehenderit nulla,
                        aliquam quos deserunt vel facilis quibusdam temporibus molestias,
                        nihil delectus expedita debitis cupiditate rerum dolore ducimus,
                        dignissimos placeat? Deleniti!</p>
                        <br />
                    <p>You can manage your <b> Orders,Users,Products,Data.</b></p>
                    <br />
                    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Perferendis nesciunt quae cumque quaerat delectus labore, omnis eveniet voluptate ea minima vel placeat iste cupiditate, earum voluptates ullam. Quo, earum illum neque quam repudiandae commodi tempora mollitia assumenda consectetur delectus laudantium error harum quasi officia? Quam necessitatibus commodi atque. Excepturi fugiat fuga omnis quas doloribus quos placeat, facere quis at reiciendis quasi assumenda eum ipsa. Sequi sunt quasi exercitationem facere nisi perferendis ratione ullam ipsa iure qui molestias quaerat praesentium assumenda corrupti, architecto consequuntur doloribus beatae officia saepe ea odit eum, iusto dolore iste! Amet accusantium earum similique quod eos odio rem ad optio perspiciatis facere ea ut molestiae commodi culpa iste, exercitationem iusto quo reiciendis in aliquid! Doloremque expedita alias quo pariatur quis est totam. Laborum pariatur odio architecto ducimus enim magnam eligendi repellendus veritatis unde vel corrupti id, est modi at iste incidunt velit.</p>
                </div>
            </div>
        </div>
    )
}

export default Dashboard