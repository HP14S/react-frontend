import { Button } from '@mui/material'
import './LandingPage.css'
import React from 'react'
import {Link} from 'react-router-dom'
const LandingPage = () => {
  return (
    <div>
      <section id='bg1'>
        <div className='row pt-5'>
          <div className="col-4"></div>
          <div className="col-4 box py-5 border text-center">
            <h3>Designed to get hired.</h3>
            <h4>Your Skills,your story is our next job-all in one</h4>
            <Link to={"/resumegenerator"}><Button sx={{ backgroundColor: "rgb(60, 12, 106)" }} varient='contained'>Make your Resume</Button></Link>
          </div>
          <div className="col-4"></div>

        </div>
      </section>
      <section id='bg2'>
        <h3 className='text-center mt-4'>Tools</h3>
        <div className='row '>
          <div className='col-6 p-5'>
            <h4>Resume</h4>
            <p>Create unlimites new resumes easily edit then afterwards</p>
            <h4>Cover letters</h4>
            <p>Easily write proffessional cover letters</p>
            <h4>Jobs</h4>
            <p>Automaticlly receive new and relevant job postings</p>
            <h4>Applications</h4>
            <p>Effortlessly manage and track your job applications in an organized manner</p>

          </div>
          <div className='col-6'>
            <img className='mt-5' height={'300px'} width={'350px'} src="https://assets-global.website-files.com/650c849d5de3338f8053cf6a/651cb882a61f7baafa40e17d_Modern-Two-Colors-Resume-Template-Preview-2.jpg" alt="" />

          </div>
        </div>
      </section>
      <section id='bg3'>

      </section>

      <section id='bg4'>
        <h3 className='text-center mt-3'>Testimony</h3>
        <div className='row p-5 '>
          <div className='col-6'>
         <h4>Trusted by proffessional worldwide</h4>
           <p>Lorem ipsum dolor sit amet consectetur  consequuntur commodi ratione corporis est, cum, nostrum qui</p>

           <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eligendi voluptatem dolorum labore ipsum magni repudiandae! Eum</p>
           <p>Lorem ipsum dolor sit amet consectetur adipisicing elit</p>
                  </div>
                  <div className='col-6'>
                       <div className='row my-3'>
                       
                     <div className="col-3 "><img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png
" alt="" /></div>
                      <div className="col-3 "><img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png
" alt="" /></div>
                       <div className="col-3 "><img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png
" alt="" /></div>
                        <div className="col-3 "><img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid3.png
" alt="" /></div>
                    </div>
                       <div className='row my-3'>
                       
                     <div className="col-3 "><img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png
" alt="" /></div>
                      <div className="col-3 "><img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png
" alt="" /></div>
                       <div className="col-3 "><img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png
" alt="" /></div>
                        <div className="col-3 "><img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid3.png
" alt="" /></div>
                    </div>
                       <div className='row my-3'>
                       
                     <div className="col-3 "><img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png
" alt="" /></div>
                      <div className="col-3 "><img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png
" alt="" /></div>
                       <div className="col-3 "><img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png
" alt="" /></div>
                        <div className="col-3 "><img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid3.png
" alt="" /></div>
                    </div>
                       <div className='row my-3'>
                       
                     <div className="col-3 "><img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png
" alt="" /></div>
                      <div className="col-3 "><img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png
" alt="" /></div>
                       <div className="col-3 "><img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png
" alt="" /></div>
                        <div className="col-3 "><img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid3.png
" alt="" /></div>
                    </div>
                  </div>
                </div>
              </section>
          </div>
          )
}

          export default LandingPage