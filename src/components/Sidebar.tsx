import React, { useState, useEffect } from 'react';
import { ShieldCheck, Key, CreditCard, Star, Lock, Shield, HardDriveDownload, Timer, Trash2, Settings, ShieldCheck as ShieldIcon, RefreshCw, User } from 'lucide-react';
import { invoke } from '@tauri-apps/api/core';


import { VaultGroup } from '../types';

interface SidebarProps {
  currentCategory: string;
  onSelectCategory: (category: string) => void;
  entryCounts: Record<string, number>;
  onLock: () => void;
  onOpenSettings: () => void;
  onOpenImportExport: () => void;
  onOpenTrash: () => void;
  onOpenAudit: () => void;
  onOpenUpdate?: () => void;
  groups?: VaultGroup[];
  onOpenLocker?: () => void;
  hasUpdate?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentCategory,
  onSelectCategory,
  entryCounts,
  onLock,
  onOpenSettings,
  onOpenImportExport,
  onOpenTrash,
  onOpenAudit,
  onOpenUpdate,
  groups = [],
  onOpenLocker,
  hasUpdate = false,
}) => {
  const [username, setUsername] = useState<string>('');

  useEffect(() => {
    invoke<string>('get_username').then(setUsername).catch(() => setUsername(''));
  }, []);
  const menuItems = [
    { id: 'all',       label: 'Toutes les entrées', icon: Key,         count: entryCounts['all']       || 0 },
    { id: 'favorites', label: 'Favoris',             icon: Star,        count: entryCounts['favorites'] || 0 },
    { id: 'Password',  label: 'Mots de passe',       icon: Key,         count: entryCounts['Password']  || 0 },
    { id: 'Card',      label: 'Cartes bancaires',    icon: CreditCard,  count: entryCounts['Card']      || 0 },
  ];

  return (
    <aside style={{
      width: '260px',
      height: '100%',
      maxHeight: '100vh',
      background: 'rgba(9, 7, 16, 0.85)',
      backdropFilter: 'blur(30px)',
      WebkitBackdropFilter: 'blur(30px)',
      borderRight: '1px solid rgba(139, 92, 246, 0.15)',
      display: 'flex',
      flexDirection: 'column',
      padding: '16px 14px',
      flexShrink: 0,
      boxSizing: 'border-box',
    }}>

      {/* Brand Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '4px 4px 18px 4px', flexShrink: 0 }}>
        <div style={{
          width: '42px', height: '42px', borderRadius: '14px',
          background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.25), rgba(124, 58, 237, 0.15))',
          border: '1px solid rgba(139, 92, 246, 0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 0 20px rgba(139, 92, 246, 0.2)',
          flexShrink: 0,
        }}>
          <ShieldCheck size={24} color="#8b5cf6" />
        </div>
        <div>
          <h2 style={{
            fontSize: '20px',
            fontWeight: 800,
            letterSpacing: '-0.3px',
            lineHeight: 1.1,
            color: '#c084fc',
            textShadow: '0 0 18px rgba(192, 132, 252, 0.8), 0 0 40px rgba(168, 85, 247, 0.5)',
          }}>
            2Secure
          </h2>
          {username && (
            <span style={{
              fontSize: '11px', color: 'rgba(203, 213, 225, 0.5)',
              display: 'flex', alignItems: 'center', gap: '4px', marginTop: '3px',
            }}>
              <User size={10} color="rgba(139,92,246,0.7)" />
              {username}
            </span>
          )}
        </div>
      </div>

      {/* Navigation (scrollable if screen height is small) */}
      <nav style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
        flex: 1,
        overflowY: 'auto',
        marginBottom: '14px',
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
      }} className="no-scrollbar">
        <div style={{
          fontSize: '11px', fontWeight: 700, color: 'rgba(203, 213, 225, 0.4)',
          textTransform: 'uppercase', letterSpacing: '0.8px',
          padding: '0 10px 10px 10px',
        }}>
          COFFRE-FORT
        </div>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentCategory === item.id;
          return (
            <button
              key={item.id}
              data-dropzone={item.id === 'all' ? 'ungrouped' : undefined}
              onClick={() => onSelectCategory(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                borderRadius: '14px',
                border: isActive ? '1px solid rgba(139, 92, 246, 0.35)' : '1px solid transparent',
                background: isActive
                  ? 'linear-gradient(135deg, rgba(124, 58, 237, 0.3) 0%, rgba(30, 16, 42, 0.5) 100%)'
                  : 'transparent',
                color: isActive ? '#ffffff' : 'rgba(203, 213, 225, 0.65)',
                fontWeight: isActive ? 600 : 500,
                cursor: 'pointer',
                transition: 'all 0.3s ease-in-out',
                textAlign: 'left',
                boxShadow: isActive ? '0 0 20px rgba(139, 92, 246, 0.2)' : 'none',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'rgba(139, 92, 246, 0.08)';
                  e.currentTarget.style.color = '#ffffff';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'rgba(203, 213, 225, 0.65)';
                }
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Icon
                  size={18}
                  color={isActive ? '#8b5cf6' : 'rgba(203, 213, 225, 0.45)'}
                />
                <span style={{ fontSize: '13.5px' }}>{item.label}</span>
              </div>
              {item.count > 0 && (
                <span style={{
                  fontSize: '11px',
                  padding: '2px 8px',
                  borderRadius: '12px',
                  background: isActive ? 'rgba(139, 92, 246, 0.3)' : 'rgba(255, 255, 255, 0.06)',
                  color: isActive ? '#ffffff' : 'rgba(203, 213, 225, 0.5)',
                  fontWeight: 600,
                }}>
                  {item.count}
                </span>
              )}
            </button>
          );
        })}

        {/* Custom Groups */}
        {groups && groups.length > 0 && (
          <>
            <div style={{
              fontSize: '11px', fontWeight: 700, color: 'rgba(203, 213, 225, 0.4)',
              textTransform: 'uppercase', letterSpacing: '0.8px',
              padding: '16px 10px 10px 10px',
            }}>
              GROUPES
            </div>
            {groups.map((group) => {
              const isActive = currentCategory === group.id;
              return (
                <button
                  key={group.id}
                  data-dropzone={group.id}
                  onClick={() => onSelectCategory(group.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 14px',
                    borderRadius: '14px',
                    border: isActive ? `1px solid ${group.color}60` : '1px solid transparent',
                    background: isActive
                      ? `linear-gradient(135deg, ${group.color}40 0%, rgba(30, 16, 42, 0.5) 100%)`
                      : 'transparent',
                    color: isActive ? '#ffffff' : 'rgba(203, 213, 225, 0.65)',
                    fontWeight: isActive ? 600 : 500,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease-in-out',
                    textAlign: 'left',
                    boxShadow: isActive ? `0 0 20px ${group.color}30` : 'none',
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                      e.currentTarget.style.color = '#ffffff';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = 'rgba(203, 213, 225, 0.65)';
                    }
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '18px' }}>{group.icon}</span>
                    <span style={{ fontSize: '13.5px' }}>{group.name}</span>
                  </div>
                </button>
              );
            })}
          </>
        )}

        {/* Locker */}
        <div style={{
          fontSize: '11px', fontWeight: 700, color: 'rgba(203, 213, 225, 0.4)',
          textTransform: 'uppercase', letterSpacing: '0.8px',
          padding: '16px 10px 10px 10px',
        }}>
          OUTILS
        </div>
        <button
          onClick={onOpenLocker}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '10px 14px',
            borderRadius: '14px',
            border: '1px solid transparent',
            background: 'transparent',
            color: 'rgba(203, 213, 225, 0.65)',
            fontWeight: 500,
            cursor: 'pointer',
            transition: 'all 0.3s ease-in-out',
            textAlign: 'left',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(139, 92, 246, 0.08)';
            e.currentTarget.style.color = '#ffffff';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = 'rgba(203, 213, 225, 0.65)';
          }}
        >
          <Lock size={18} color="rgba(203, 213, 225, 0.45)" />
          <span style={{ fontSize: '13.5px' }}>File Locker chiffré</span>
        </button>
      </nav>

      {/* Footer Section (Always pinned to bottom) */}
      <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '10px', paddingTop: '16px', borderTop: '1px solid rgba(139, 92, 246, 0.15)' }}>
        
        {/* Security Status (Minimalist) */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 4px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Shield size={12} color="#8b5cf6" />
            <span style={{ fontSize: '10px', fontWeight: 600, color: 'rgba(203, 213, 225, 0.5)', letterSpacing: '0.5px' }}>ARGON2ID · AES-256</span>
          </div>
          <span style={{ fontSize: '10px', color: '#10b981', display: 'flex', alignItems: 'center', gap: '3px', fontWeight: 600 }}>
            <Timer size={10} /> 5m
          </span>
        </div>

        {/* Minimalist Icon Toolbar */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          background: 'rgba(13, 10, 24, 0.4)',
          border: '1px solid rgba(139, 92, 246, 0.1)',
          borderRadius: '12px',
          padding: '6px',
        }}>
          {[
            { onClick: onOpenAudit, icon: ShieldIcon, color: '#a855f7', title: 'Audit' },
            { onClick: onOpenTrash, icon: Trash2, color: 'rgba(203, 213, 225, 0.7)', title: 'Corbeille', hoverColor: '#ef4444' },
            { onClick: onOpenImportExport, icon: HardDriveDownload, color: 'rgba(203, 213, 225, 0.7)', title: 'Import / Export', hoverColor: '#ffffff' },
            { onClick: onOpenSettings, icon: Settings, color: 'rgba(203, 213, 225, 0.7)', title: 'Paramètres', hoverColor: '#c084fc' },
          ].map((btn, i) => (
            <button
              key={i}
              onClick={btn.onClick}
              title={btn.title}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                color: btn.color,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(139, 92, 246, 0.15)';
                e.currentTarget.style.color = btn.hoverColor || btn.color;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = btn.color;
              }}
            >
              <btn.icon size={16} />
            </button>
          ))}
          
          {/* Update Button (Special badge treatment) */}
          <button
            onClick={onOpenUpdate}
            title={hasUpdate ? 'Mise à jour disponible !' : 'Rechercher des mises à jour'}
            style={{
              width: '32px', height: '32px', borderRadius: '8px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: hasUpdate ? 'rgba(245, 158, 11, 0.15)' : 'transparent',
              border: 'none', cursor: 'pointer', transition: 'all 0.2s ease',
              color: hasUpdate ? '#f59e0b' : 'rgba(203, 213, 225, 0.7)',
              position: 'relative'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = hasUpdate ? 'rgba(245, 158, 11, 0.25)' : 'rgba(139, 92, 246, 0.15)'; e.currentTarget.style.color = hasUpdate ? '#f59e0b' : '#ffffff'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = hasUpdate ? 'rgba(245, 158, 11, 0.15)' : 'transparent'; e.currentTarget.style.color = hasUpdate ? '#f59e0b' : 'rgba(203, 213, 225, 0.7)'; }}
          >
            <RefreshCw size={16} />
            {hasUpdate && (
              <span style={{
                position: 'absolute', top: '4px', right: '4px', width: '6px', height: '6px',
                borderRadius: '50%', background: '#f59e0b', boxShadow: '0 0 6px #f59e0b',
                animation: 'pulse-badge 1.8s ease-in-out infinite',
              }} />
            )}
          </button>
        </div>

        {/* Lock Button (Prominent) */}
        <button
          onClick={onLock}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '10px',
            fontSize: '12.5px',
            fontWeight: 600,
            borderRadius: '12px',
            border: '1px solid rgba(239, 68, 68, 0.25)',
            color: '#ef4444',
            background: 'rgba(239, 68, 68, 0.08)',
            cursor: 'pointer',
            transition: 'all 0.2s',
            boxShadow: '0 4px 12px rgba(239, 68, 68, 0.05)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(239, 68, 68, 0.15)';
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(239, 68, 68, 0.15)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(239, 68, 68, 0.08)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(239, 68, 68, 0.05)';
          }}
        >
          <Lock size={15} />
          <span>Verrouiller le coffre</span>
        </button>
      </div>
    </aside>
  );
};



