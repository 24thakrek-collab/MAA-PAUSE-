import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DEMO_DOCTORS } from '../data/mockData';
import { DoctorProfile } from '../types';
import {
  Stethoscope,
  Video,
  Phone,
  MapPin,
  Calendar,
  Clock,
  Star,
  CheckCircle2,
  Sparkles,
  Info,
  Check,
  X,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const DoctorDirectoryView: React.FC = () => {
  const { appointments, bookAppointment, cancelAppointment, motherProfile, moodHistory } = useApp();

  const [activeTab, setActiveTab] = useState<'directory' | 'my-appointments'>('directory');
  const [selectedRoleFilter, setSelectedRoleFilter] = useState<string>('all');
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorProfile | null>(null);

  // Booking modal form state
  const [bookingDate, setBookingDate] = useState<string>('Tomorrow, Nov 6');
  const [bookingTime, setBookingTime] = useState<string>('02:30 PM');
  const [bookingMode, setBookingMode] = useState<'video' | 'audio' | 'in_person'>('video');
  const [concernText, setConcernText] = useState<string>('');
  const [shareMoodTrend, setShareMoodTrend] = useState<boolean>(true);
  const [bookingSuccess, setBookingSuccess] = useState<boolean>(false);

  const filteredDoctors = selectedRoleFilter === 'all'
    ? DEMO_DOCTORS
    : DEMO_DOCTORS.filter((d) => d.role.toLowerCase().includes(selectedRoleFilter.toLowerCase()));

  const handleOpenBooking = (doc: DoctorProfile) => {
    setSelectedDoctor(doc);
    setBookingDate(doc.availableDays[0] || 'Tomorrow');
    setBookingTime(doc.availableSlots[0] || '10:00 AM');
    setBookingMode(doc.consultationModes[0] || 'video');
    setBookingSuccess(false);
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDoctor) return;

    bookAppointment({
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      doctorRole: selectedDoctor.role,
      date: bookingDate,
      timeSlot: bookingTime,
      consultationMode: bookingMode,
      concernDescription: concernText.trim() || 'General postpartum emotional health consultation',
      shareMoodData: shareMoodTrend,
    });

    setBookingSuccess(true);
    try {
      confetti({
        particleCount: 40,
        spread: 60,
        colors: ['#0D9488', '#2DD4BF', '#F472B6'],
      });
    } catch {}
  };

  return (
    <div className="space-y-8 pb-24 max-w-5xl mx-auto">
      {/* Header & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold mb-1">
            <Stethoscope className="w-3.5 h-3.5 text-teal-600" />
            <span>Maternal Healthcare Specialist Network</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">
            Doctors, Psychologists &amp; Doulas
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Specialized perinatal mental health care tailored to the physical and emotional realities of new motherhood.
          </p>
        </div>

        {/* Tab switcher: Directory vs My Appointments */}
        <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1 self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('directory')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              activeTab === 'directory'
                ? 'bg-white text-slate-900 font-bold shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Find a Specialist
          </button>
          <button
            onClick={() => setActiveTab('my-appointments')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
              activeTab === 'my-appointments'
                ? 'bg-white text-teal-700 font-bold shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>My Consultations</span>
            {appointments.length > 0 && (
              <span className="w-4 h-4 rounded-full bg-teal-600 text-white text-[10px] flex items-center justify-center">
                {appointments.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Sample Doctor Profiles Notice */}
      <div className="p-3.5 rounded-2xl bg-teal-50 border border-teal-200/80 text-xs text-teal-900 flex items-start gap-2.5">
        <Info className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="font-semibold">Sample Doctors &amp; Counselors:</strong> You can select any doctor below, pick an available time, and request a consultation to see how easy it is to get caring professional support.
        </div>
      </div>

      {activeTab === 'my-appointments' ? (
        /* My Appointments Tab */
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 font-display">
            Your Scheduled Consultations ({appointments.length})
          </h2>

          {appointments.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-white border border-slate-200 space-y-3">
              <Calendar className="w-10 h-10 text-slate-300 mx-auto" />
              <h3 className="text-sm font-bold text-slate-700">No appointments scheduled yet</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Explore our directory of perinatal psychiatrists, psychologists, and doulas to book a supportive consultation.
              </p>
              <button
                onClick={() => setActiveTab('directory')}
                className="px-4 py-2 rounded-xl bg-teal-600 text-white font-semibold text-xs hover:bg-teal-700 transition-colors"
              >
                Browse Specialists Directory
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {appointments.map((apt) => (
                <div
                  key={apt.id}
                  className="p-5 rounded-3xl bg-white border border-teal-100 shadow-xs space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full">
                        {apt.consultationMode.toUpperCase()} CONSULTATION
                      </span>
                      <h3 className="font-bold text-slate-900 text-base mt-1">
                        {apt.doctorName}
                      </h3>
                      <p className="text-xs text-slate-500">{apt.doctorRole}</p>
                    </div>

                    <span
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                        apt.status === 'confirmed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {apt.status}
                    </span>
                  </div>

                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 text-xs space-y-1.5 font-mono">
                    <div className="flex items-center gap-2 text-slate-700">
                      <Calendar className="w-3.5 h-3.5 text-teal-600" />
                      <span>{apt.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-700">
                      <Clock className="w-3.5 h-3.5 text-teal-600" />
                      <span>{apt.timeSlot}</span>
                    </div>
                  </div>

                  <div className="text-xs text-slate-600 italic">
                    Reason: &ldquo;{apt.concernDescription}&rdquo;
                  </div>

                  {apt.shareMoodData && (
                    <div className="text-[11px] text-teal-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Mood trend history attached for doctor review</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                    <button
                      onClick={() => alert(`Simulated Video Room: Meeting link for ${apt.doctorName} will open 5 minutes prior to appointment.`)}
                      className="px-3.5 py-1.5 rounded-xl bg-teal-600 text-white font-semibold hover:bg-teal-700 transition-colors"
                    >
                      Join Waiting Room
                    </button>
                    {apt.status === 'confirmed' && (
                      <button
                        onClick={() => cancelAppointment(apt.id)}
                        className="text-slate-400 hover:text-rose-600 transition-colors"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* Specialists Directory */
        <div className="space-y-6">
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold text-slate-500 mr-1">Filter role:</span>
            {['all', 'psychiatrist', 'psychologist', 'obstetrician', 'counselor'].map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedRoleFilter(filter)}
                className={`px-3 py-1.5 rounded-xl border capitalize transition-colors ${
                  selectedRoleFilter === filter
                    ? 'bg-teal-600 border-teal-600 text-white font-semibold shadow-xs'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {filter === 'all' ? 'All Roles' : filter}
              </button>
            ))}
          </div>

          {/* Doctors Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredDoctors.map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-3xl border border-rose-100/90 hover:border-teal-300 p-6 shadow-xs hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  {/* Top info with avatar placeholder */}
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-teal-400 to-emerald-500 text-white flex items-center justify-center font-bold text-lg shrink-0 shadow-xs">
                      {doc.name.split(' ').map((n) => n[0]).join('')}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-slate-900 text-base truncate">
                          {doc.name}
                        </h3>
                        <span className="text-[10px] text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded font-bold font-mono shrink-0">
                          DEMO
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-teal-700">{doc.role}</p>
                      <p className="text-[11px] text-slate-500 truncate">{doc.qualification}</p>

                      <div className="flex items-center gap-3 text-xs mt-1 text-slate-600">
                        <span className="flex items-center gap-1 text-amber-500 font-semibold font-mono">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          {doc.rating}
                        </span>
                        <span>·</span>
                        <span>{doc.experienceYears} Years Exp</span>
                        <span>·</span>
                        <span className="font-mono">{doc.fee}</span>
                      </div>
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {doc.bio}
                  </p>

                  {/* Areas of Support Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {doc.areasOfSupport.map((area, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md"
                      >
                        {area}
                      </span>
                    ))}
                  </div>

                  {/* Available Slots Preview */}
                  <div className="pt-2 border-t border-slate-100">
                    <div className="text-[11px] font-semibold text-slate-500 mb-1.5 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-teal-600" />
                      Available Next Slots:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {doc.availableSlots.slice(0, 3).map((slot, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2 py-1 rounded-lg bg-teal-50 border border-teal-200/60 text-teal-800 text-[11px] font-mono font-medium"
                        >
                          {slot}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Booking Button */}
                <button
                  onClick={() => handleOpenBooking(doc)}
                  className="w-full py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors shadow-xs mt-3"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  Request Appointment
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Step-by-Step Booking Modal */}
      {selectedDoctor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-teal-100 overflow-hidden text-slate-800">
            {/* Modal Top */}
            <div className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white p-5 flex items-center justify-between">
              <div>
                <span className="text-[11px] text-teal-100 uppercase tracking-wider font-semibold">
                  Appointment Request · Demo Mode
                </span>
                <h3 className="text-lg font-bold font-display mt-0.5">
                  Book with {selectedDoctor.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedDoctor(null)}
                className="p-1 rounded-full text-white/80 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {bookingSuccess ? (
              <div className="p-8 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold font-display text-slate-900">
                  Appointment Request Confirmed!
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed max-w-sm mx-auto">
                  Your appointment with <strong>{selectedDoctor.name}</strong> has been logged for <strong>{bookingDate} at {bookingTime}</strong> ({bookingMode}).
                </p>
                <div className="p-3 bg-teal-50 border border-teal-100 rounded-xl text-teal-800 text-xs">
                  {shareMoodTrend
                    ? '✓ Your recent 7-day mood snapshot will be shared with the doctor so you do not have to repeat your struggle.'
                    : 'Your mood history remains private.'}
                </div>
                <div className="pt-2 flex justify-center gap-3">
                  <button
                    onClick={() => {
                      setSelectedDoctor(null);
                      setActiveTab('my-appointments');
                    }}
                    className="px-5 py-2.5 rounded-xl bg-teal-600 text-white text-xs font-semibold hover:bg-teal-700 transition-colors"
                  >
                    View in My Consultations
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleConfirmBooking} className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
                {/* Mode */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
                    Consultation Format
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {selectedDoctor.consultationModes.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setBookingMode(m)}
                        className={`p-2.5 rounded-xl border text-center text-xs capitalize transition-all ${
                          bookingMode === m
                            ? 'bg-teal-50 border-teal-500 text-teal-900 font-bold ring-1 ring-teal-500'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Day selector */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
                    Choose Date
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {selectedDoctor.availableDays.map((day) => (
                      <button
                        key={day}
                        type="button"
                        onClick={() => setBookingDate(day)}
                        className={`p-2 rounded-xl border text-center text-xs transition-all ${
                          bookingDate === day
                            ? 'bg-teal-50 border-teal-500 text-teal-900 font-bold ring-1 ring-teal-500'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Slot selector (inspired by image_a9b28847.png) */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
                    Available Time Slot
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {selectedDoctor.availableSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setBookingTime(slot)}
                        className={`p-2 rounded-xl border font-mono text-xs transition-all ${
                          bookingTime === slot
                            ? 'bg-teal-600 text-white font-bold shadow-xs'
                            : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Description of concern */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
                    Short Description of Concern
                  </label>
                  <textarea
                    rows={2}
                    value={concernText}
                    onChange={(e) => setConcernText(e.target.value)}
                    placeholder="e.g. Severe fatigue, trouble sleeping even when baby sleeps, tearful spells in evening..."
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-teal-400"
                  />
                </div>

                {/* Consent to share mood trend */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    id="shareData"
                    checked={shareMoodTrend}
                    onChange={(e) => setShareMoodTrend(e.target.checked)}
                    className="w-4 h-4 accent-teal-600 rounded mt-0.5"
                  />
                  <label htmlFor="shareData" className="text-xs text-slate-600 cursor-pointer leading-relaxed">
                    <strong className="text-slate-800">Attach my recent 7-day mood snapshot:</strong> This gives the specialist context about your sleep and stress trajectory before the call, reducing the burden of explaining everything from scratch.
                  </label>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedDoctor(null)}
                    className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs transition-colors shadow-xs"
                  >
                    Confirm Request ({bookingTime})
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
