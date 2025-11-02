'use client';

import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Box,
  Typography,
  Button,
  Chip,
  Divider,
  IconButton,
} from '@mui/material';
import {
  LocationOn,
  LocalShipping,
  Inventory,
  Scale,
  AttachMoney,
  Update,
  Share,
  CheckCircle,
  Schedule,
  CalendarToday,
} from '@mui/icons-material';

interface CargoData {
  origin: string;
  destination: string;
  vehicleType: string;
  cargoType: string;
  tonnage: string;
  quantity: string;
  fare: string;
  description: string;
  loaded: boolean;
  date: string;
  time: string;
}

const CargoCard = () => {
  const [cargoData] = useState<CargoData>({
    origin: 'تهران',
    destination: 'اصفهان',
    vehicleType: 'کامیون 10 تن',
    cargoType: 'مواد غذایی',
    tonnage: '8.5',
    quantity: '3',
    fare: '15,000,000',
    description: 'بار فوری - نیاز به تخلیه سریع',
    loaded: true,
    date: '1403/08/12',
    time: '14:30',
  });

  const handleUpdate = () => {
    console.log('بروزرسانی بار');
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'اطلاعات بار',
          text: `بار از ${cargoData.origin} به ${cargoData.destination}`,
        });
      } catch (err) {
        console.log('اشتراک‌گذاری لغو شد');
      }
    } else {
      alert('اشتراک‌گذاری در این مرورگر پشتیبانی نمی‌شود');
    }
  };

  const InfoRow = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) => (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
      <Box sx={{ color: '#6e3055', display: 'flex', alignItems: 'center', minWidth: 24 }}>
        {icon}
      </Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography variant="caption" sx={{ color: '#666', display: 'block', fontSize: '0.7rem', lineHeight: 1.2 }}>
          {label}
        </Typography>
        <Typography variant="body2" sx={{ fontWeight: 500, color: '#1e314f', fontSize: '0.875rem', lineHeight: 1.3 }}>
          {value}
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Card
      elevation={8}
      sx={{
        maxWidth: 420,
        width: '100%',
        borderRadius: 3,
        overflow: 'hidden',
        background: '#fff',
      }}
    >
      <Box
        sx={{
          background: 'linear-gradient(135deg, #6e3055 0%, #1e314f 100%)',
          p: 2,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <CalendarToday sx={{ color: '#fff', fontSize: 18 }} />
          <Typography variant="body2" sx={{ color: '#fff', fontSize: '0.8rem' }}>
            {cargoData.date}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Schedule sx={{ color: '#fff', fontSize: 18 }} />
          <Typography variant="body2" sx={{ color: '#fff', fontSize: '0.8rem' }}>
            {cargoData.time}
          </Typography>
        </Box>
        {cargoData.loaded && (
          <Chip
            icon={<CheckCircle sx={{ fontSize: 16 }} />}
            label="بارگیری شده"
            size="small"
            sx={{
              bgcolor: '#4caf50',
              color: '#fff',
              fontWeight: 600,
              fontSize: '0.7rem',
              height: 26,
              '& .MuiChip-icon': { color: '#fff' },
            }}
          />
        )}
      </Box>

      <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
        <Box sx={{ mb: 2 }}>
          <InfoRow
            icon={<LocationOn sx={{ fontSize: 20 }} />}
            label="مبدا"
            value={cargoData.origin}
          />
          <InfoRow
            icon={<LocationOn sx={{ fontSize: 20 }} />}
            label="مقصد"
            value={cargoData.destination}
          />
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box sx={{ mb: 2 }}>
          <InfoRow
            icon={<LocalShipping sx={{ fontSize: 20 }} />}
            label="نوع ماشین"
            value={cargoData.vehicleType}
          />
          <InfoRow
            icon={<Inventory sx={{ fontSize: 20 }} />}
            label="نوع بار"
            value={cargoData.cargoType}
          />
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 2 }}>
          <Box>
            <InfoRow
              icon={<Scale sx={{ fontSize: 20 }} />}
              label="تناژ"
              value={`${cargoData.tonnage} تن`}
            />
          </Box>
          <Box>
            <InfoRow
              icon={<Inventory sx={{ fontSize: 20 }} />}
              label="تعداد"
              value={cargoData.quantity}
            />
          </Box>
        </Box>

        <InfoRow
          icon={<AttachMoney sx={{ fontSize: 20 }} />}
          label="کرایه"
          value={`${cargoData.fare} تومان`}
        />

        {cargoData.description && (
          <>
            <Divider sx={{ my: 2 }} />
            <Box>
              <Typography variant="caption" sx={{ color: '#666', display: 'block', mb: 0.5, fontSize: '0.7rem' }}>
                توضیحات
              </Typography>
              <Typography variant="body2" sx={{ color: '#1e314f', fontSize: '0.875rem', lineHeight: 1.5 }}>
                {cargoData.description}
              </Typography>
            </Box>
          </>
        )}

        <Box sx={{ display: 'flex', gap: 1.5, mt: 2.5 }}>
          <Button
            variant="contained"
            startIcon={<Update />}
            onClick={handleUpdate}
            fullWidth
            sx={{
              bgcolor: '#6e3055',
              py: 1.2,
              fontSize: '0.9rem',
              fontWeight: 600,
              textTransform: 'none',
              '&:hover': {
                bgcolor: '#5a2645',
              },
            }}
          >
            بروزرسانی بار
          </Button>
          <IconButton
            onClick={handleShare}
            sx={{
              bgcolor: '#1e314f',
              color: '#fff',
              '&:hover': {
                bgcolor: '#152439',
              },
              width: 48,
              height: 48,
            }}
          >
            <Share />
          </IconButton>
        </Box>
      </CardContent>
    </Card>
  );
};

export default CargoCard;
