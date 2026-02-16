// import { Grid, Card, CardContent, Typography, Box } from "@mui/material";
// import TrendingUpIcon from "@mui/icons-material/TrendingUp";
// import TrendingDownIcon from "@mui/icons-material/TrendingDown";
// import { Icon } from "@iconify/react";

// const TopCard = ({ title, value, rate, isUp, icon }) => {
//   return (
//     <Grid item xs={12} sm={6} lg={3}>
//       <Card sx={{ backgroundColor: "#111B34", color: "white", borderRadius: 3 }}>
//         <CardContent>
//           <Box display="flex" justifyContent="space-between" alignItems="center">
//             <Icon icon={icon} width={28} />
//             {isUp ? (
//               <TrendingUpIcon color="success" />
//             ) : (
//               <TrendingDownIcon color="error" />
//             )}
//           </Box>

//           <Typography variant="body2" sx={{ mt: 2, opacity: 0.7 }}>
//             {title}
//           </Typography>

//           <Typography variant="h5" fontWeight="bold">
//             {value}
//           </Typography>

//           <Typography
//             variant="caption"
//             sx={{ color: isUp ? "success.main" : "error.main" }}
//           >
//             {rate}
//           </Typography>
//         </CardContent>
//       </Card>
//     </Grid>
//   );
// };

// export default TopCard;
