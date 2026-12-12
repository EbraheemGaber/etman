import React from 'react'
import { Box, Stack, Typography } from '@mui/material'
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined'
import PhoneIphoneOutlinedIcon from '@mui/icons-material/PhoneIphoneOutlined'
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined'
import { Link } from 'react-router-dom'

const footerTextColor='#fdf0d5'

const FooterHeading=({children})=>(
  <Typography component="h2" variant="h6" fontWeight={700} mb={1} sx={{color:footerTextColor}}>
    {children}
  </Typography>
)

const ContactLine=({icon,children})=>(
  <Stack direction="row" spacing={1} alignItems="flex-start">
    <Box sx={{color:footerTextColor,display:'flex',pt:0.25}}>{icon}</Box>
    <Box component="div" sx={{color:footerTextColor,typography:'body2',lineHeight:1.9}}>
      {children}
    </Box>
  </Stack>
)

export const Footer=()=>{
  const mainLinks=[
    'الرئيسية',
    'من نحن',
    'عملائنا',
    'آخر الأخبار',
    'الأسئلة المتكررة',
    'سياسة الاستخدام',
    'اتصل بنا'
  ]

  return (
    <Stack
      component="footer"
      dir="rtl"
      lang="ar"
      sx={{
        backgroundColor:'#7f1428',
        color:footerTextColor,
        px:{xs:2,md:4},
        py:{xs:4,md:5},
        rowGap:3
      }}
    >
      <Stack
        direction={{xs:'column',md:'row'}}
        spacing={{xs:4,md:5}}
        justifyContent="space-between"
        alignItems="flex-start"
      >
        <Stack spacing={1.5} flex={1} minWidth={0}>
          <Box
            component={Link}
            to="/"
            aria-label="الصفحة الرئيسية - عتمان جروب"
            sx={{display:'inline-flex',width:'fit-content'}}
          >
            <Box
              component="img"
              src="/images/etman-logo-cream.png"
              alt="عتمان جروب"
              sx={{width:{xs:180,md:205},height:70,objectFit:'contain',objectPosition:'right'}}
            />
          </Box>
          <Typography variant="body2" sx={{color:footerTextColor,lineHeight:2}}>
            عتمان جروب هي شركة محلية أسسها وأدارها السيد حسن عتمان منذ عام 1967.
            بدأت رحلة السيد عتمان نحو النجاح بفضل تطور شركته من خلال إنتاج أول
            شريط من البولي بروبلين وشرائط الزينة لعرضها في السوق المصرية في ذلك الوقت.
          </Typography>
          <Typography
            component="span"
            variant="body2"
            fontWeight={700}
            sx={{color:footerTextColor,cursor:'pointer',width:'fit-content'}}
          >
            اقرأ المزيد
          </Typography>
        </Stack>

        <Stack spacing={1.5} flex={1} minWidth={0}>
          <FooterHeading>المقر الرئيسي</FooterHeading>
          <ContactLine icon={<LocationOnOutlinedIcon fontSize="small"/>}>
            14 شارع خليل بك، متفرع من شارع إسماعيل صبري، الجمرك، الإسكندرية، مصر
          </ContactLine>
          <ContactLine icon={<PhoneIphoneOutlinedIcon fontSize="small"/>}>
            <Stack spacing={0.25}>
              <Box component="a" href="tel:+201006180117" sx={{color:'inherit',textDecoration:'none',direction:'ltr'}}>
                +2 0100 618 0117
              </Box>
              <Box component="a" href="tel:+203486731" sx={{color:'inherit',textDecoration:'none',direction:'ltr'}}>
                +203 48 67 31
              </Box>
              <Box component="a" href="tel:+2034815941" sx={{color:'inherit',textDecoration:'none',direction:'ltr'}}>
                +203 48 15 941
              </Box>
            </Stack>
          </ContactLine>
          <ContactLine icon={<AccessTimeOutlinedIcon fontSize="small"/>}>
            <Stack spacing={0.25}>
              <Typography variant="body2" fontWeight={700} sx={{color:footerTextColor}}>
                مواعيد العمل
              </Typography>
              <Typography variant="body2" sx={{color:footerTextColor}}>
                طوال أيام الأسبوع، من 9 صباحًا وحتى 9 مساءً
              </Typography>
            </Stack>
          </ContactLine>
        </Stack>

        <Stack spacing={0.75} flex={0.65} minWidth={0}>
          <FooterHeading>القائمة الرئيسية</FooterHeading>
          {mainLinks.map((label,index)=>(
            <Typography
              key={label}
              component={index===0?Link:'span'}
              to={index===0?'/':undefined}
              variant="body2"
              sx={{
                color:footerTextColor,
                py:0.4,
                borderBottom:index<mainLinks.length-1?'1px dotted rgba(253,240,213,.35)':'none',
                textDecoration:'none'
              }}
            >
              {label}
            </Typography>
          ))}
        </Stack>
      </Stack>

      <Typography
        variant="body2"
        textAlign="center"
        sx={{color:footerTextColor}}
      >
        © عتمان جروب {new Date().getFullYear()} - جميع الحقوق محفوظة
      </Typography>
    </Stack>
  )
}
