import { useState } from 'react';
import {
  createTheme,
  ThemeProvider,
  CssBaseline,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Stack,
  Typography,
} from '@mui/material';
import { StarRounded } from '@mui/icons-material';
import { LazyLoadImage } from 'react-lazy-load-image-component';

import Header from './layout/Header';
import Footer from './layout/Footer';
import stays from './assets/stays.json';

// Temas claro y oscuro
const light = createTheme({
  palette: { mode: 'light', primary: { main: '#000' }, secondary: { main: '#EB5757' } },
});
const dark = createTheme({
  palette: { mode: 'dark', background: { default: '#1D1F20' }, primary: { main: '#fff' }, secondary: { main: '#EB5757' } },
});

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [location, setLocation] = useState(null);
  const [guests, setGuests] = useState(0);

  const filteredStays = stays.filter(
    (stay) =>
      (location === null || stay.city + ', ' + stay.country === location) &&
      stay.maxGuests >= guests
  );

  return (
    <ThemeProvider theme={darkMode ? dark : light}>
      <CssBaseline enableColorScheme />

      {/* Botón modo oscuro/claro */}
      <Box sx={{ position: 'fixed', top: 10, right: 10, zIndex: 1000 }}>
        <Button variant="contained" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? 'Modo Claro' : 'Modo Oscuro'}
        </Button>
      </Box>

      <Header locationChanger={setLocation} guestsChanger={setGuests} />

      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gap: 3,
            paddingY: 5,
            gridTemplateColumns: {
              xs: '1fr',        // móvil
              sm: 'repeat(2, 1fr)', // tablet
              md: 'repeat(3, 1fr)', // desktop
            },
          }}
        >
          {filteredStays.map((stay, index) => (
            <Card key={stay.title + index} sx={{ border: 0, boxShadow: 0, background: 'unset', height: '100%' }}>
              <Box sx={{ position: 'relative', width: '100%', paddingTop: '67%' }}>
                <LazyLoadImage
                  src={stay.photo}
                  alt={stay.title}
                  effect="opacity"
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderRadius: '16px',
                  }}
                />
              </Box>

              <CardContent sx={{ padding: 0, paddingTop: '0.5em' }}>
                <Box display="flex" justifyContent="space-between">
                  <Box>
                    {stay.superHost && (
                      <Button
                        variant="outlined"
                        size="small"
                        sx={{
                          fontSize: '0.7em',
                          borderRadius: '20px',
                          lineHeight: 1.3,
                          textTransform: 'uppercase',
                          fontWeight: 'bold',
                          marginRight: '1em',
                        }}
                      >
                        Super host
                      </Button>
                    )}
                    <Typography variant="body2" sx={{ opacity: 0.7 }}>
                      {stay.type + (stay.beds ? ' · ' + stay.beds + ' beds' : '')}
                    </Typography>
                  </Box>

                  <Stack direction="row" alignItems="center" gap={0.5}>
                    <StarRounded color="secondary" />
                    <Typography variant="body2">{stay.rating}</Typography>
                  </Stack>
                </Box>

                <Typography gutterBottom variant="h6">{stay.title}</Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>

      <Footer />
    </ThemeProvider>
  );
};

export default App;
