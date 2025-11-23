import React, { useState } from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

const categories = [
  {
    title: 'Men Tailoring',
    desc: 'Custom fits and premium stitching for men.',
    image:
      'https://plus.unsplash.com/premium_photo-1667520520217-e2b0b3a12994?w=900&auto=format&fit=crop&q=60',
  },
  {
    title: 'Women Tailoring',
    desc: 'Designer outfits crafted perfectly for women.',
    image:
      'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=900&auto=format&fit=crop&q=60',
  },
  {
    title: 'Alterations',
    desc: 'Quick fixes and adjustments to your garments.',
    image:
      'https://plus.unsplash.com/premium_photo-1682089430804-5145ea94b622?w=900&auto=format&fit=crop&q=60',
  },
  {
    title: 'Custom Design',
    desc: 'Unique designs tailored exactly to your style.',
    image:
      'https://images.unsplash.com/photo-1630272777562-17735957d8c0?w=900&auto=format&fit=crop&q=60',
  },
];

const Homepage: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f8f8f8',
        padding: '16px 0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
      }}
    >
      <h2 style={{ fontSize: 24, marginBottom: 16, color: '#222' }}>
        Welcome to Taylor App
      </h2>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
        <DialogTitle>Pricing</DialogTitle>
        <DialogContent>
          <ul style={{ paddingLeft: 20 }}>
            <li>Basic: $10/month</li>
            <li>Pro: $20/month</li>
            <li>Enterprise: Contact us</li>
          </ul>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto',
          width: '100vw',
          maxWidth: 420,
          gap: 16,
          scrollBehavior: 'smooth',
          alignItems: 'center',
        }}
      >
        {categories.map((cat, idx) => (
          <Card
            key={idx}
            sx={{ width: '90vw', maxWidth: 360, borderRadius: 3, boxShadow: 2 }}
          >
            <CardMedia
              component="img"
              height="200"
              image={cat.image}
              alt={cat.title}
              style={{ objectFit: 'cover' }}
            />
            <CardContent>
              <Typography variant="h6" gutterBottom>
                {cat.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {cat.desc}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </div>

      <Button
        variant="contained"
        color="primary"
        onClick={() => setOpen(true)}
        style={{
          position: 'fixed',
          left: 0,
          right: 0,
          bottom: 0,
          width: '100vw',
          maxWidth: 420,
          margin: '0 auto',
          borderRadius: 0,
          padding: '18px 0',
          fontSize: 18,
          zIndex: 1000,
        }}
      >
        View Pricing
      </Button>
    </div>
  );
}; 

export default Homepage;