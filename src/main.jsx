import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { useState } from "react";
import {
  Heart, Users, BookOpen, ShoppingBag, IndianRupee, Gift,
  Utensils, Menu, X, Phone, Mail, MapPin, Calendar,
  CheckCircle, Clock, Star, ChevronRight, Upload,
  Camera, Shirt, Baby, Handshake, MessageCircle,
  LayoutDashboard, TrendingUp, UserCheck, Package,
  Edit3, Check, AlertCircle, Image as ImageIcon, Globe
} from "lucide-react";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
