import { defineGkdApp } from '@gkd-kit/define';
export default defineGkdApp({
  id: 'cn.kuwo.player',
  name: 'kuwo',
  groups: [
    {
      key: 0,
      name: 'agreement',
      activityIds: ['cn.kuwo.player.activities.EntryActivity'],
      rules: {
        matches: ['[id="android:id/tv_ok"]'],
      },
    },
    {
      key: 1,
      name: 'login',
      activityIds: ['cn.kuwo.player.activities.MainActivity'],
      rules: {
        matches: ['[id="android:id/iv_close"]'],
      },
    },
    {
      key: 2,
      name: 'ad',
      activityIds: ['cn.kuwo.player.activities.MainActivity'],
      rules: {
        matches: ['[id="android:id/iv_business_personal_dia_close"]'],
      },
    },
    
  ],
});
