import React from 'react'
import icon from '../../../Image/icon.png'
import './glassEffect.scss'

export default function GlassEffect() {
  return (
		<div className='text'>
          <div className='blur'>
              <img src={icon} />
				<p className='win'>SoundInfluencer</p>
			</div>
			<p>
				TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST
				TEST TEST TEST TEST TEST TEST TEST TEST TEST TEST
				
			</p>
		</div>
	)
}
