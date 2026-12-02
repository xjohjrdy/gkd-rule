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
        matches: ['[id="cn.kuwo.player:id/tv_ok"]'],
      },
    },
    {
      key: 1,
      name: 'login',
      activityIds: ['cn.kuwo.player.activities.MainActivity'],
      rules: {
        matches: ['[id="cn.kuwo.player:id/iv_close"]'],
      },
    },
    {
      key: 2,
      name: 'ad',
      activityIds: ['cn.kuwo.player.activities.MainActivity'],
      rules: {
        matches: ['[id="cn.kuwo.player:id/iv_business_personal_dia_close"]'],
      },
    },
    {
      key: 3,
      name: 'ad2',
      activityIds: ['cn.kuwo.player.activities.EntryActivity'],
      rules: {
        matches: ['[id="cn.kuwo.player:id/qq_skip_button"]'],
      },
    },
    {
      key: 5,
      name: 'cancel button',
      activityIds: ['cn.kuwo.player.activities.MainActivity'],
      rules: {
        matches: ['[vid="cancel"]'],
      },
    },
    {
      key: 6,
      name: 'pay',
      activityIds: ['cn.kuwo.player.activities.MainActivity'],
      rules: {
        matches: [
          '@ViewGroup <2 ViewGroup < ViewGroup < FrameLayout < [vid="content"] < RelativeLayout < [vid="fl_container"]',
        ],
      },
    },
  ],
});
