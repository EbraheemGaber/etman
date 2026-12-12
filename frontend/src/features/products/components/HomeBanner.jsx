import React from 'react'
import { Box, Button, Stack, Typography } from '@mui/material'
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded'

const bannerBackground='linear-gradient(125deg,#b21e35 0%,#a51d31 55%,#7f1428 100%)'

export const HomeBanner=()=>(
  <Box
    component="section"
    aria-label="عتمان جروب"
    dir="rtl"
    lang="ar"
    sx={{
      pt:{xs:2,md:3},
      background:{xs:bannerBackground,lg:'transparent'},
      fontFamily:'Cairo, Tahoma, sans-serif',
      '& *:not(svg)':{fontFamily:'Cairo, Tahoma, sans-serif'}
    }}
  >
    <Box
      sx={{
        position:'relative',
        display:'grid',
        gridTemplateColumns:{xs:'1fr',md:'1.2fr .8fr'},
        alignItems:'center',
        gap:{xs:2,md:4},
        width:'100%',
        minHeight:{xs:540,sm:590,md:640},
        boxSizing:'border-box',
        px:{xs:3,sm:6,md:10},
        py:{xs:5,md:6},
        overflow:'hidden',
        color:'#fdf0d5',
        background:{xs:'transparent',lg:bannerBackground},
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          position:'absolute',
          width:{xs:250,md:420},
          height:{xs:250,md:420},
          left:{xs:-145,md:-120},
          bottom:{xs:-180,md:-220},
          border:'1px solid rgba(255,255,255,.32)',
          borderRadius:'50%',
          boxShadow:'0 0 0 30px rgba(255,255,255,.08),0 0 0 68px rgba(255,255,255,.05)',
          pointerEvents:'none'
        }}
      />

      <Box
        component="svg"
        aria-hidden="true"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        sx={{
          position:'absolute',
          zIndex:0,
          left:0,
          bottom:-1,
          width:'100%',
          height:{xs:64,sm:78,md:96},
          pointerEvents:'none'
        }}
      >
        <path
          d="M0 42 C180 112 330 5 520 45 C720 96 865 112 1040 55 C1200 2 1320 22 1440 60 L1440 120 L0 120 Z"
          fill="#faf8f7"
        />
        <path
          d="M0 42 C180 112 330 5 520 45 C720 96 865 112 1040 55 C1200 2 1320 22 1440 60"
          fill="none"
          stroke="rgba(255,255,255,.8)"
          strokeWidth="2"
        />
      </Box>

      <Stack
        spacing={{xs:1.5,md:2}}
        sx={{
          position:'relative',
          zIndex:1,
          alignItems:'flex-start',
          textAlign:'right'
        }}
      >
        <Typography
          sx={{
            px:1.5,
            py:.55,
            border:'1px solid rgba(255,255,255,.5)',
            borderRadius:99,
            bgcolor:'rgba(255,255,255,.16)',
            color:'#fdf0d5',
            fontSize:12,
            fontWeight:800,
            letterSpacing:.5
          }}
        >
          {'ETMAN GROUP'}
        </Typography>
        <Typography
          component="h1"
          sx={{
            maxWidth:680,
            color:'#fdf0d5',
            fontSize:{xs:'2.25rem',sm:'3rem',md:'clamp(3rem,4vw,4.4rem)'},
            fontWeight:800,
            lineHeight:1.25,
            textWrap:'balance'
          }}
        >
          {'مجموعة عتمان'}
          <Box component="span" sx={{display:'block',color:'#fdf0d5'}}>
            {'هوية تثق بها'}
          </Box>
        </Typography>
        <Typography sx={{maxWidth:540,color:'#fdf0d5',fontSize:{xs:14,sm:16},lineHeight:1.9}}>
          {'اسم يجمع بين الثقة والجودة، ورؤية تضع رضاكم في المقدمة.'}
        </Typography>
        <Button
          component="a"
          href="#products"
          variant="contained"
          endIcon={<ArrowBackRoundedIcon/>}
          sx={{
            mt:.5,
            px:3,
            py:1.1,
            borderRadius:99,
            bgcolor:'#003049',
            color:'#fdf0d5',
            fontWeight:800,
            boxShadow:'0 7px 16px rgba(50,0,10,.2)',
            '&:hover':{bgcolor:'#00273d',transform:'translateY(-2px)'},
            transition:'transform .2s ease,background-color .2s ease'
          }}
        >
          {'تسوق منتجاتنا'}
        </Button>
      </Stack>

      <Box
        aria-label="شعار عتمان جروب"
        sx={{
          display:{xs:'none',md:'grid'},
          position:'relative',
          zIndex:1,
          width:{md:310,lg:380},
          height:{md:310,lg:380},
          justifySelf:'center',
          placeItems:'center',
          border:'1px solid rgba(255,255,255,.45)',
          borderRadius:'50%',
          bgcolor:'rgba(255,255,255,.08)',
          boxShadow:'0 0 0 15px rgba(255,255,255,.1),inset 0 0 55px rgba(255,255,255,.12)'
        }}
      >
        <Box
          sx={{
            width:'72%',
            height:'72%',
            display:'flex',
            flexDirection:'column',
            alignItems:'center',
            justifyContent:'center',
            gap:.5,
            border:'1px solid rgba(255,255,255,.55)',
            borderRadius:'50%',
            bgcolor:'#7f1428',
            boxShadow:'0 18px 40px rgba(70,0,0,.08)'
          }}
        >
          <Box
            component="img"
            src="/images/etman-logo-cream.png"
            alt="ETMAN GROUP"
            sx={{width:'92%',height:'auto',objectFit:'contain'}}
          />
        </Box>
      </Box>
    </Box>
  </Box>
)
