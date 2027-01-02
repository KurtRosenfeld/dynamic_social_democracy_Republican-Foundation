// parliaments.js
// This wraps d3-parliament to handle multiple state parliaments
(function() {
  'use strict';
  
  window.ParliamentData = {
    configs: {
      meck_stre: {
        totalSeatsKey: 'meck_stre_seats',
        conditionalParties: [
          {
            id: 'kpd', legend: 'KPD', name: 'KPD', 
            qualityKey: 'kpd_r_meck_stre',
            condition: function(Q) { return Q.kpd_r_meck_stre; }
          },
          {
            id: 'sapd', legend: 'SAPD', name: 'SAPD', 
            qualityKey: 'sapd_r_meck_stre',
            condition: function(Q) { return Q.sapd_formed && Q.sapd_r_meck_stre; }
          },
          {
            id: 'uspd', legend: 'USPD', name: 'USPD',
            qualityKey: 'uspd_r_meck_stre',
            condition: function(Q) { return Q.uspd_r_meck_stre; }
          },
          {
            id: 'spd', legend: 'SPD', name: 'SPD', 
            qualityKey: 'spd_r_meck_stre',
            condition: function(Q) { return Q.spd_r_meck_stre; }
          },
          {
            id: 'ddp', 
            legend: function(Q) { return Q.ddp_name; },
            name: function(Q) { return Q.ddp_name; },
            qualityKey: 'ddp_r_meck_stre',
            condition: function(Q) { return Q.ddp_r_meck_stre && !Q.lvp_formed; }
          },
          {
            id: 'lvp', legend: 'LVP', name: 'LVP',
            qualityKey: 'lvp_r_meck_stre',
            condition: function(Q) { return Q.lvp_r_meck_stre && Q.lvp_formed; }
          },
          {
            id: 'hb', legend: 'VHG', name: 'VHG',
            qualityKey: 'vhg_r_meck_stre',
            condition: function(Q) { return Q.vhg_r_meck_stre; }
          },
          {
            id: 'other', legend: 'Other', name: 'Others',
            qualityKey: 'true_other_r_meck_stre',
            condition: function(Q) { return Q.true_other_r_meck_stre; }
          },
          {
            id: 'dvp', legend: 'DVP', name: 'DVP',
            qualityKey: 'dvp_r_meck_stre',
            condition: function(Q) { return Q.dvp_r_meck_stre && !Q.lvp_formed && Q.dvp_exist; }
          },
          {
            id: 'kvp', legend: 'KVP', name: 'KVP',
            qualityKey: 'kvp_r_meck_stre',
            condition: function(Q) { return Q.kvp_formed && Q.kvp_r_meck_stre; }
          },
          {
            id: 'farm', legend: 'Farm', name: 'Farm',
            qualityKey: 'farm_r_meck_stre',
            condition: function(Q) { return Q.farm_r_meck_stre; }
          },
          {
            id: 'wp', legend: 'WP', name: 'WP',
            qualityKey: 'wp_r_meck_stre',
            condition: function(Q) { return Q.wp_r_meck_stre; }
          },
          {
            id: 'rl', legend: 'RL', name: 'RL',
            qualityKey: 'rl_r_meck_stre',
            condition: function(Q) { return Q.rl_r_meck_stre; }
          },
          {
            id: 'vrp', legend: 'VRP', name: 'VRP',
            qualityKey: 'vrp_r_meck_stre',
            condition: function(Q) { return Q.vrp_r_meck_stre; }
          },
          {
            id: 'dnvp', legend: 'DNVP', name: 'DNVP', 
            qualityKey: 'dnvp_r_meck_stre',
            condition: function(Q) { return Q.dnvp_r_meck_stre; }
          },
          {
            id: 'dnf', legend: 'DNF', name: 'DNF',
            qualityKey: 'dnf_r_meck_stre',
            condition: function(Q) { return Q.dnf_formed && Q.dnf_r_meck_stre; }
          },
          {
            id: 'dvfp', legend: 'DVFP', name: 'DVFP', 
            qualityKey: 'dvfp_r_meck_stre',
            condition: function(Q) { return Q.dvfp_r_meck_stre; }
          },
          {
            id: 'nsfb', legend: 'NSFB', name: 'NSFB', 
            qualityKey: 'nsfb_r_meck_stre',
            condition: function(Q) { return Q.nsfb_r_meck_stre; }
          },
          {
            id: 'nsdap', legend: 'NSDAP', name: 'NSDAP', 
            qualityKey: 'nsdap_r_meck_stre',
            condition: function(Q) { return Q.nsdap_r_meck_stre; }
          }
        ]
      },

      meck_schwe: {
        totalSeatsKey: 'meck_schwe_seats',
        conditionalParties: [
          {
            id: 'kpd', legend: 'KPD', name: 'KPD', 
            qualityKey: 'kpd_r_meck_schwe',
            condition: function(Q) { return Q.kpd_r_meck_schwe; }
          },
          {
            id: 'sapd', legend: 'SAPD', name: 'SAPD', 
            qualityKey: 'sapd_r_meck_schwe',
            condition: function(Q) { return Q.sapd_formed && Q.sapd_r_meck_schwe; }
          },
          {
            id: 'uspd', legend: 'USPD', name: 'USPD',
            qualityKey: 'uspd_r_meck_schwe',
            condition: function(Q) { return Q.uspd_r_meck_schwe; }
          },
          {
            id: 'spd', legend: 'SPD', name: 'SPD', 
            qualityKey: 'spd_r_meck_schwe',
            condition: function(Q) { return Q.spd_r_meck_schwe; }
          },
          {
            id: 'ddp', 
            legend: function(Q) { return Q.ddp_name; },
            name: function(Q) { return Q.ddp_name; },
            qualityKey: 'ddp_r_meck_schwe',
            condition: function(Q) { return Q.ddp_r_meck_schwe && !Q.lvp_formed; }
          },
          {
            id: 'lvp', legend: 'LVP', name: 'LVP',
            qualityKey: 'lvp_r_meck_schwe',
            condition: function(Q) { return Q.lvp_r_meck_schwe && Q.lvp_formed; }
          },
          {
            id: 'wp', legend: 'WP', name: 'WP',
            qualityKey: 'wp_r_meck_schwe',
            condition: function(Q) { return Q.wp_r_meck_schwe; }
          },
          {
            id: 'other', legend: 'Other', name: 'Others',
            qualityKey: 'true_other_r_meck_schwe',
            condition: function(Q) { return Q.true_other_r_meck_schwe; }
          },
          {
            id: 'dvp', legend: 'DVP', name: 'DVP',
            qualityKey: 'dvp_r_meck_schwe',
            condition: function(Q) { return Q.dvp_r_meck_schwe && !Q.lvp_formed && Q.dvp_exist; }
          },
          {
            id: 'kvp', legend: 'KVP', name: 'KVP',
            qualityKey: 'kvp_r_meck_schwe',
            condition: function(Q) { return Q.kvp_formed && Q.kvp_r_meck_schwe; }
          },
          {
            id: 'dnvp', legend: 'DNVP', name: 'DNVP', 
            qualityKey: 'dnvp_r_meck_schwe',
            condition: function(Q) { return Q.dnvp_r_meck_schwe; }
          },
          {
            id: 'dnf', legend: 'DNF', name: 'DNF',
            qualityKey: 'dnf_r_meck_schwe',
            condition: function(Q) { return Q.dnf_formed && Q.dnf_r_meck_schwe; }
          },
          {
            id: 'dvfp', legend: 'DVFP', name: 'DVFP', 
            qualityKey: 'dvfp_r_meck_schwe',
            condition: function(Q) { return Q.dvfp_r_meck_schwe; }
          },
          {
            id: 'nsfb', legend: 'NSFB', name: 'NSFB', 
            qualityKey: 'nsfb_r_meck_schwe',
            condition: function(Q) { return Q.nsfb_r_meck_schwe; }
          },
          {
            id: 'nsdap', legend: 'NSDAP', name: 'NSDAP', 
            qualityKey: 'nsdap_r_meck_schwe',
            condition: function(Q) { return Q.nsdap_r_meck_schwe; }
          }
        ]
      },

      bavaria: {
        totalSeatsKey: 'bavaria_seats',
        conditionalParties: [
          {
            id: 'kpd', legend: 'KPD', name: 'KPD', 
            qualityKey: 'kpd_r_bavaria',
            condition: function(Q) { return Q.kpd_r_bavaria; }
          },
          {
            id: 'sapd', legend: 'SAPD', name: 'SAPD', 
            qualityKey: 'sapd_r_bavaria',
            condition: function(Q) { return Q.sapd_formed && Q.sapd_r_bavaria; }
          },
          {
            id: 'uspd', legend: 'USPD', name: 'USPD',
            qualityKey: 'uspd_r_bavaria',
            condition: function(Q) { return Q.uspd_r_bavaria; }
          },
          {
            id: 'spd', legend: 'SPD', name: 'SPD', 
            qualityKey: 'spd_r_bavaria',
            condition: function(Q) { return Q.spd_r_bavaria; }
          },
          {
            id: 'kag', legend: 'CSP', name: 'CSP',
            qualityKey: 'csp_r_bavaria',
            condition: function(Q) { return Q.csp_r_bavaria; }
          },
          {
            id: 'ddp', 
            legend: function(Q) { return Q.ddp_name; },
            name: function(Q) { return Q.ddp_name; },
            qualityKey: 'ddp_r_bavaria',
            condition: function(Q) { return Q.ddp_r_bavaria && !Q.lvp_formed; }
          },
          {
            id: 'lvp', legend: 'LVP', name: 'LVP',
            qualityKey: 'lvp_r_bavaria',
            condition: function(Q) { return Q.lvp_r_bavaria && Q.lvp_formed; }
          },
          {
            id: 'z', legend: 'Z', name: 'Z',
            qualityKey: 'true_z_r_bavaria',
            condition: function(Q) { return Q.true_z_r_bavaria; }
          },
          {
            id: 'farm', legend: 'Farm', name: 'Farm',
            qualityKey: 'farm_r_bavaria',
            condition: function(Q) { return Q.farm_r_bavaria; }
          },
          {
            id: 'other', legend: 'Other', name: 'Others',
            qualityKey: 'true_other_r_bavaria',
            condition: function(Q) { return Q.true_other_r_bavaria; }
          },
          {
            id: 'bvp', legend: 'BVP', name: 'BVP',
            qualityKey: 'bvp_r_bavaria',
            condition: function(Q) { return Q.bvp_r_bavaria; }
          },
          {
            id: 'dvp', legend: 'DVP', name: 'DVP',
            qualityKey: 'dvp_r_bavaria',
            condition: function(Q) { return Q.dvp_r_bavaria && !Q.lvp_formed && Q.dvp_exist; }
          },
          {
            id: 'kvp', legend: 'KVP', name: 'KVP',
            qualityKey: 'kvp_r_bavaria',
            condition: function(Q) { return Q.kvp_formed && Q.kvp_r_bavaria; }
          },
          {
            id: 'dnvp', legend: 'DNVP', name: 'DNVP', 
            qualityKey: 'dnvp_r_bavaria',
            condition: function(Q) { return Q.dnvp_r_bavaria; }
          },
          {
            id: 'dnf', legend: 'DNF', name: 'DNF',
            qualityKey: 'dnf_r_bavaria',
            condition: function(Q) { return Q.dnf_formed && Q.dnf_r_bavaria; }
          },
          {
            id: 'dvfp', legend: 'DVFP', name: 'DVFP', 
            qualityKey: 'dvfp_r_bavaria',
            condition: function(Q) { return Q.dvfp_r_bavaria; }
          },
          {
            id: 'nsfb', legend: 'NSFB', name: 'NSFB', 
            qualityKey: 'nsfb_r_bavaria',
            condition: function(Q) { return Q.nsfb_r_bavaria; }
          },
          {
            id: 'nsdap', legend: 'NSDAP', name: 'NSDAP', 
            qualityKey: 'nsdap_r_bavaria',
            condition: function(Q) { return Q.nsdap_r_bavaria; }
          }
        ]
      },

baden: {
        totalSeatsKey: 'baden_seats',
        conditionalParties: [
          {
            id: 'kpd', legend: 'KPD', name: 'KPD', 
            qualityKey: 'kpd_r_baden',
            condition: function(Q) { return Q.kpd_r_baden; }
          },
          {
            id: 'sapd', legend: 'SAPD', name: 'SAPD', 
            qualityKey: 'sapd_r_baden',
            condition: function(Q) { return Q.sapd_formed && Q.sapd_r_baden; }
          },
          {
            id: 'uspd', legend: 'USPD', name: 'USPD',
            qualityKey: 'uspd_r_baden',
            condition: function(Q) { return Q.uspd_r_baden; }
          },
          {
            id: 'spd', legend: 'SPD', name: 'SPD', 
            qualityKey: 'spd_r_baden',
            condition: function(Q) { return Q.spd_r_baden; }
          },
          {
            id: 'ddp', 
            legend: function(Q) { return Q.ddp_name; },
            name: function(Q) { return Q.ddp_name; },
            qualityKey: 'ddp_r_baden',
            condition: function(Q) { return Q.ddp_r_baden && !Q.lvp_formed; }
          },
          {
            id: 'lvp', legend: 'LVP', name: 'LVP',
            qualityKey: 'lvp_r_baden',
            condition: function(Q) { return Q.lvp_r_baden && Q.lvp_formed; }
          },
          {
            id: 'z', legend: 'Z', name: 'Z',
            qualityKey: 'z_r_baden',
            condition: function(Q) { return Q.z_r_baden; }
          },
          {
            id: 'other', legend: 'Other', name: 'Others',
            qualityKey: 'true_other_r_baden',
            condition: function(Q) { return Q.true_other_r_baden; }
          },
          {
            id: 'dvp', legend: 'DVP', name: 'DVP',
            qualityKey: 'dvp_r_baden',
            condition: function(Q) { return Q.dvp_r_baden && !Q.lvp_formed && Q.dvp_exist; }
          },
          {
            id: 'wp', legend: 'WP', name: 'WP',
            qualityKey: 'wp_r_baden',
            condition: function(Q) { return Q.wp_r_baden; }
          },
          {
            id: 'kvp', legend: 'KVP', name: 'KVP',
            qualityKey: 'kvp_r_baden',
            condition: function(Q) { return Q.kvp_formed && Q.kvp_r_baden; }
          },
          {
            id: 'farm3', legend: 'Farmers', name: 'Farmers',
            qualityKey: 'farm_r_baden',
            condition: function(Q) { return Q.farm_r_baden; }
          },
          {
            id: 'csvd', legend: 'CSVD', name: 'CSVD',
            qualityKey: 'csvd_r_baden',
            condition: function(Q) { return Q.csvd_exists && Q.csvd_r_baden; }
          },
          {
            id: 'farm2', legend: 'CNBL', name: 'CNBL',
            qualityKey: 'cnbl_r_baden',
            condition: function(Q) { return Q.cnbl_exists && Q.cnbl_r_baden; }
          },
          {
            id: 'dnvp', legend: 'DNVP', name: 'DNVP', 
            qualityKey: 'dnvp_r_baden',
            condition: function(Q) { return Q.dnvp_r_baden; }
          },
          {
            id: 'dnf', legend: 'DNF', name: 'DNF',
            qualityKey: 'dnf_r_baden',
            condition: function(Q) { return Q.dnf_formed && Q.dnf_r_baden; }
          },
          {
            id: 'dvfp', legend: 'DVFP', name: 'DVFP', 
            qualityKey: 'dvfp_r_baden',
            condition: function(Q) { return Q.dvfp_r_baden; }
          },
          {
            id: 'nsfb', legend: 'NSFB', name: 'NSFB', 
            qualityKey: 'nsfb_r_baden',
            condition: function(Q) { return Q.nsfb_r_baden; }
          },
          {
            id: 'nsdap', legend: 'NSDAP', name: 'NSDAP', 
            qualityKey: 'nsdap_r_baden',
            condition: function(Q) { return Q.nsdap_r_baden; }
          }
        ]
      },


      wurttemberg: {
        totalSeatsKey: 'wurttemberg_seats',
        conditionalParties: [
          {
            id: 'kpd', legend: 'KPD', name: 'KPD', 
            qualityKey: 'kpd_r_wurttemberg',
            condition: function(Q) { return Q.kpd_r_wurttemberg; }
          },
          {
            id: 'sapd', legend: 'SAPD', name: 'SAPD', 
            qualityKey: 'sapd_r_wurttemberg',
            condition: function(Q) { return Q.sapd_formed && Q.sapd_r_wurttemberg; }
          },
          {
            id: 'uspd', legend: 'USPD', name: 'USPD',
            qualityKey: 'uspd_r_wurttemberg',
            condition: function(Q) { return Q.uspd_r_wurttemberg; }
          },
          {
            id: 'spd', legend: 'SPD', name: 'SPD', 
            qualityKey: 'spd_r_wurttemberg',
            condition: function(Q) { return Q.spd_r_wurttemberg; }
          },
          {
            id: 'ddp', 
            legend: function(Q) { return Q.ddp_name; },
            name: function(Q) { return Q.ddp_name; },
            qualityKey: 'ddp_r_wurttemberg',
            condition: function(Q) { return Q.ddp_r_wurttemberg && !Q.lvp_formed; }
          },
          {
            id: 'lvp', legend: 'LVP', name: 'LVP',
            qualityKey: 'lvp_r_wurttemberg',
            condition: function(Q) { return Q.lvp_r_wurttemberg && Q.lvp_formed; }
          },
          {
            id: 'z', legend: 'Z', name: 'Z',
            qualityKey: 'z_r_wurttemberg',
            condition: function(Q) { return Q.z_r_wurttemberg; }
          },
          {
            id: 'csvd', legend: 'CSVD', name: 'CSVD',
            qualityKey: 'csvd_r_wurttemberg',
            condition: function(Q) { return Q.csvd_r_wurttemberg; }
          },
          {
            id: 'dvp', legend: 'DVP', name: 'DVP',
            qualityKey: 'dvp_r_wurttemberg',
            condition: function(Q) { return Q.dvp_r_wurttemberg && !Q.lvp_formed && Q.dvp_exist; }
          },
          {
            id: 'farm2', legend: 'WBWB', name: 'WBWB',
            qualityKey: 'wbwb_r_wurttemberg',
            condition: function(Q) { return Q.wbwb_r_wurttemberg; }
          },
          {
            id: 'kvp', legend: 'KVP', name: 'KVP',
            qualityKey: 'kvp_r_wurttemberg',
            condition: function(Q) { return Q.kvp_formed && Q.kvp_r_wurttemberg; }
          },
          {
            id: 'farm3', legend: 'Farmers', name: 'Farmers',
            qualityKey: 'farm_r_wurttemberg',
            condition: function(Q) { return Q.farm_r_wurttemberg; }
          },
          {
            id: 'vrp', legend: 'VRP', name: 'VRP',
            qualityKey: 'vrp_r_wurttemberg',
            condition: function(Q) { return Q.vrp_r_wurttemberg; }
          },
          {
            id: 'dnvp', legend: 'DNVP', name: 'DNVP', 
            qualityKey: 'dnvp_r_wurttemberg',
            condition: function(Q) { return Q.dnvp_r_wurttemberg; }
          },
          {
            id: 'dnf', legend: 'DNF', name: 'DNF',
            qualityKey: 'dnf_r_wurttemberg',
            condition: function(Q) { return Q.dnf_formed && Q.dnf_r_wurttemberg; }
          },
          {
            id: 'nsfb', legend: 'NSFB', name: 'NSFB', 
            qualityKey: 'nsfb_r_wurttemberg',
            condition: function(Q) { return Q.nsfb_r_wurttemberg; }
          },
          {
            id: 'nsdap', legend: 'NSDAP', name: 'NSDAP', 
            qualityKey: 'nsdap_r_wurttemberg',
            condition: function(Q) { return Q.nsdap_r_wurttemberg; }
          }
        ]
      },


      saxony: {
        totalSeatsKey: 'saxony_seats',
        conditionalParties: [
          {
            id: 'kpd', legend: 'KPD', name: 'KPD', 
            qualityKey: 'kpd_r_saxony',
            condition: function(Q) { return Q.kpd_r_saxony; }
          },
          {
            id: 'kpo', legend: 'KPO', name: 'KPO', 
            qualityKey: 'kpo_r_saxony',
            condition: function(Q) { return Q.kpo_r_saxony; }
          },
          {
            id: 'sapd', legend: 'SAPD', name: 'SAPD', 
            qualityKey: 'sapd_r_saxony',
            condition: function(Q) { return Q.sapd_formed && Q.sapd_r_saxony; }
          },
          {
            id: 'uspd', legend: 'USPD', name: 'USPD',
            qualityKey: 'uspd_r_saxony',
            condition: function(Q) { return Q.uspd_r_saxony; }
          },
          {
            id: 'spd', legend: 'SPD', name: 'SPD', 
            qualityKey: 'spd_r_saxony',
            condition: function(Q) { return Q.spd_r_saxony; }
          },
          {
            id: 'right_spd', legend: 'I', name: 'I', 
            qualityKey: 'right_spd_r_saxony',
            condition: function(Q) { return Q.right_spd_r_saxony; }
          },
          {
            id: 'aspd', legend: 'ASPD', name: 'ASPD', 
            qualityKey: 'aspd_r_saxony',
            condition: function(Q) { return Q.aspd_r_saxony; }
          },
          {
            id: 'ddp', 
            legend: function(Q) { return Q.ddp_name; },
            name: function(Q) { return Q.ddp_name; },
            qualityKey: 'ddp_r_saxony',
            condition: function(Q) { return Q.ddp_r_saxony && !Q.lvp_formed; }
          },
          {
            id: 'lvp', legend: 'LVP', name: 'LVP',
            qualityKey: 'lvp_r_saxony',
            condition: function(Q) { return Q.lvp_r_saxony && Q.lvp_formed; }
          },
          {
            id: 'z', legend: 'Z', name: 'Z',
            qualityKey: 'z_r_saxony',
            condition: function(Q) { return Q.z_r_saxony; }
          },
          {
            id: 'other', legend: 'Other', name: 'Others',
            qualityKey: 'true_other_r_saxony',
            condition: function(Q) { return Q.true_other_r_saxony; }
          },
          {
            id: 'dvp', legend: 'DVP', name: 'DVP',
            qualityKey: 'dvp_r_saxony',
            condition: function(Q) { return Q.dvp_r_saxony && !Q.lvp_formed && Q.dvp_exist; }
          },
          {
            id: 'farm4', legend: 'Farmers', name: 'Farmers',
            qualityKey: 'farm_r_saxony',
            condition: function(Q) { return Q.farm_r_saxony && Q.dnvp_ideology == "Moderate"; }
          },
          {
            id: 'wp', legend: 'WP', name: 'WP',
            qualityKey: 'wp_r_saxony',
            condition: function(Q) { return Q.wp_r_saxony; }
          },
          {
            id: 'vrp', legend: 'VRP', name: 'VRP',
            qualityKey: 'vrp_r_saxony',
            condition: function(Q) { return Q.vrp_r_saxony; }
          },
          {
            id: 'vnr', legend: 'VNR', name: 'VNR',
            qualityKey: 'vnr_r_saxony',
            condition: function(Q) { return Q.vnr_r_saxony; }
          },{
            id: 'csvd', legend: 'CSVD', name: 'CSVD',
            qualityKey: 'csvd_r_saxony',
            condition: function(Q) { return Q.csvd_exists && Q.csvd_r_saxony; }
          },
          {
            id: 'kvp', legend: 'KVP', name: 'KVP',
            qualityKey: 'kvp_r_saxony',
            condition: function(Q) { return Q.kvp_formed && Q.kvp_r_saxony; }
          },
          {
            id: 'farm4', legend: 'Farmers', name: 'Farmers',
            qualityKey: 'farm_r_saxony',
            condition: function(Q) { return Q.farm_r_saxony && Q.dnvp_ideology == "Radical"; }
          },
          {
            id: 'dnvp', legend: 'DNVP', name: 'DNVP', 
            qualityKey: 'dnvp_r_saxony',
            condition: function(Q) { return Q.dnvp_r_saxony; }
          },
          {
            id: 'dnf', legend: 'DNF', name: 'DNF',
            qualityKey: 'dnf_r_saxony',
            condition: function(Q) { return Q.dnf_formed && Q.dnf_r_saxony; }
          },
          {
            id: 'dvfp', legend: 'DVFP', name: 'DVFP', 
            qualityKey: 'dvfp_r_saxony',
            condition: function(Q) { return Q.dvfp_r_saxony; }
          },
          {
            id: 'nsfb', legend: 'NSFB', name: 'NSFB', 
            qualityKey: 'nsfb_r_saxony',
            condition: function(Q) { return Q.nsfb_r_saxony; }
          },
          {
            id: 'nsdap', legend: 'NSDAP', name: 'NSDAP', 
            qualityKey: 'nsdap_r_saxony',
            condition: function(Q) { return Q.nsdap_r_saxony; }
          }
        ]
      },

      thuringia: {
        totalSeatsKey: 'thuringia_seats',
        conditionalParties: [
          {
            id: 'kpd', legend: 'KPD', name: 'KPD', 
            qualityKey: 'kpd_r_thuringia',
            condition: function(Q) { return Q.kpd_r_thuringia; }
          },
          {
            id: 'kpo', legend: 'KPO', name: 'KPO', 
            qualityKey: 'kpo_r_thuringia',
            condition: function(Q) { return Q.kpo_r_thuringia; }
          },
          {
            id: 'sapd', legend: 'SAPD', name: 'SAPD', 
            qualityKey: 'sapd_r_thuringia',
            condition: function(Q) { return Q.sapd_formed && Q.sapd_r_thuringia; }
          },
          {
            id: 'uspd', legend: 'USPD', name: 'USPD',
            qualityKey: 'uspd_r_thuringia',
            condition: function(Q) { return Q.uspd_r_thuringia; }
          },
          {
            id: 'spd', legend: 'SPD', name: 'SPD', 
            qualityKey: 'spd_r_thuringia',
            condition: function(Q) { return Q.spd_r_thuringia; }
          },
          {
            id: 'right_spd', legend: 'I', name: 'I', 
            qualityKey: 'right_spd_r_thuringia',
            condition: function(Q) { return Q.right_spd_r_thuringia; }
          },
          {
            id: 'aspd', legend: 'ASPD', name: 'ASPD', 
            qualityKey: 'aspd_r_thuringia',
            condition: function(Q) { return Q.aspd_r_thuringia; }
          },
          {
            id: 'ddp', 
            legend: function(Q) { return Q.ddp_name; },
            name: function(Q) { return Q.ddp_name; },
            qualityKey: 'ddp_r_thuringia',
            condition: function(Q) { return Q.ddp_r_thuringia && !Q.lvp_formed; }
          },
          {
            id: 'lvp', legend: 'LVP', name: 'LVP',
            qualityKey: 'lvp_r_thuringia',
            condition: function(Q) { return Q.lvp_r_thuringia && Q.lvp_formed; }
          },
          {
            id: 'z', legend: 'Z', name: 'Z',
            qualityKey: 'z_r_thuringia',
            condition: function(Q) { return Q.z_r_thuringia; }
          },
          {
            id: 'other', legend: 'Other', name: 'Others',
            qualityKey: 'true_other_r_thuringia',
            condition: function(Q) { return Q.true_other_r_thuringia; }
          },
          {
            id: 'dvp', legend: 'DVP', name: 'DVP',
            qualityKey: 'dvp_r_thuringia',
            condition: function(Q) { return Q.dvp_r_thuringia && !Q.lvp_formed && Q.dvp_exist; }
          },
          {
            id: 'bl', legend: 'OB', name: 'OB',
            qualityKey: 'bl_r_thuringia',
            condition: function(Q) { return Q.bl_r_thuringia; }
          },
          {
            id: 'wp', legend: 'WP', name: 'WP',
            qualityKey: 'wp_r_thuringia',
            condition: function(Q) { return Q.wp_r_thuringia; }
          },
          {
            id: 'vrp', legend: 'VRP', name: 'VRP',
            qualityKey: 'vrp_r_thuringia',
            condition: function(Q) { return Q.vrp_r_thuringia; }
          },
          {
            id: 'csvd', legend: 'CSVD', name: 'CSVD',
            qualityKey: 'csvd_r_thuringia',
            condition: function(Q) { return Q.csvd_exists && Q.csvd_r_thuringia; }
          },
          {
            id: 'kvp', legend: 'KVP', name: 'KVP',
            qualityKey: 'kvp_r_thuringia',
            condition: function(Q) { return Q.kvp_formed && Q.kvp_r_thuringia; }
          },
          {
            id: 'farm4', legend: 'Farmers', name: 'Farmers',
            qualityKey: 'farm_r_thuringia',
            condition: function(Q) { return Q.farm_r_thuringia; }
          },
          {
            id: 'dnvp', legend: 'DNVP', name: 'DNVP', 
            qualityKey: 'dnvp_r_thuringia',
            condition: function(Q) { return Q.dnvp_r_thuringia; }
          },
          {
            id: 'dnf', legend: 'DNF', name: 'DNF',
            qualityKey: 'dnf_r_thuringia',
            condition: function(Q) { return Q.dnf_formed && Q.dnf_r_thuringia; }
          },
          {
            id: 'dvfp', legend: 'DVFP', name: 'DVFP', 
            qualityKey: 'dvfp_r_thuringia',
            condition: function(Q) { return Q.dvfp_r_thuringia; }
          },
          {
            id: 'nsfb', legend: 'NSFB', name: 'NSFB', 
            qualityKey: 'nsfb_r_thuringia',
            condition: function(Q) { return Q.nsfb_r_thuringia; }
          },
          {
            id: 'nsdap', legend: 'NSDAP', name: 'NSDAP', 
            qualityKey: 'nsdap_r_thuringia',
            condition: function(Q) { return Q.nsdap_r_thuringia; }
          }
        ]
      },

       hesse: {
        totalSeatsKey: 'hesse_seats',
        conditionalParties: [
          {
            id: 'kpd', legend: 'KPD', name: 'KPD', 
            qualityKey: 'kpd_r_hesse',
            condition: function(Q) { return Q.kpd_r_hesse; }
          },
          {
            id: 'kpo', legend: 'KPO', name: 'KPO', 
            qualityKey: 'kpo_r_hesse',
            condition: function(Q) { return Q.kpo_r_hesse; }
          },
          {
            id: 'sapd', legend: 'SAPD', name: 'SAPD', 
            qualityKey: 'sapd_r_hesse',
            condition: function(Q) { return Q.sapd_formed && Q.sapd_r_hesse; }
          },
          {
            id: 'uspd', legend: 'USPD', name: 'USPD',
            qualityKey: 'uspd_r_hesse',
            condition: function(Q) { return Q.uspd_r_hesse; }
          },
          {
            id: 'spd', legend: 'SPD', name: 'SPD', 
            qualityKey: 'spd_r_hesse',
            condition: function(Q) { return Q.spd_r_hesse; }
          },
          {
            id: 'aspd', legend: 'ASPD', name: 'ASPD', 
            qualityKey: 'aspd_r_hesse',
            condition: function(Q) { return Q.aspd_r_hesse; }
          },
          {
            id: 'ddp', 
            legend: function(Q) { return Q.ddp_name; },
            name: function(Q) { return Q.ddp_name; },
            qualityKey: 'ddp_r_hesse',
            condition: function(Q) { return Q.ddp_r_hesse && !Q.lvp_formed; }
          },
          {
            id: 'lvp', legend: 'LVP', name: 'LVP',
            qualityKey: 'lvp_r_hesse',
            condition: function(Q) { return Q.lvp_r_hesse && Q.lvp_formed; }
          },
          {
            id: 'z', legend: 'Z', name: 'Z',
            qualityKey: 'z_r_hesse',
            condition: function(Q) { return Q.z_r_hesse; }
          },
          {
            id: 'dvp', legend: 'DVP', name: 'DVP',
            qualityKey: 'dvp_r_hesse',
            condition: function(Q) { return Q.dvp_r_hesse && !Q.lvp_formed && Q.dvp_exist; }
          },
          {
            id: 'wp', legend: 'WP', name: 'WP',
            qualityKey: 'wp_r_hesse',
            condition: function(Q) { return Q.wp_r_hesse; }
          },
          {
            id: 'vrp', legend: 'VRP', name: 'VRP',
            qualityKey: 'vrp_r_hesse',
            condition: function(Q) { return Q.vrp_r_hesse; }
          },
          {
            id: 'other', legend: 'Other', name: 'Others',
            qualityKey: 'true_other_r_hesse',
            condition: function(Q) { return Q.true_other_r_hesse; }
          },
          {
            id: 'kvp', legend: 'KVP', name: 'KVP',
            qualityKey: 'kvp_r_hesse',
            condition: function(Q) { return Q.kvp_formed && Q.kvp_r_hesse; }
          },
          {
            id: 'farm2', legend: 'Farmers', name: 'Farmers',
            qualityKey: 'farm_r_hesse',
            condition: function(Q) { return Q.farm_r_hesse; }
          },
          {
            id: 'dnvp', legend: 'DNVP', name: 'DNVP', 
            qualityKey: 'dnvp_r_hesse',
            condition: function(Q) { return Q.dnvp_r_hesse; }
          },
          {
            id: 'dnf', legend: 'DNF', name: 'DNF',
            qualityKey: 'dnf_r_hesse',
            condition: function(Q) { return Q.dnf_formed && Q.dnf_r_hesse; }
          },
          {
            id: 'dvfp', legend: 'DVFP', name: 'DVFP', 
            qualityKey: 'dvfp_r_hesse',
            condition: function(Q) { return Q.dvfp_r_hesse; }
          },
          {
            id: 'nsfb', legend: 'NSFB', name: 'NSFB', 
            qualityKey: 'nsfb_r_hesse',
            condition: function(Q) { return Q.nsfb_r_hesse; }
          },
          {
            id: 'nsdap', legend: 'NSDAP', name: 'NSDAP', 
            qualityKey: 'nsdap_r_hesse',
            condition: function(Q) { return Q.nsdap_r_hesse; }
          }
        ]
      },



       hamburg: {
        totalSeatsKey: 'hamburg_seats',
        conditionalParties: [
          {
            id: 'kpd', legend: 'KPD', name: 'KPD', 
            qualityKey: 'kpd_r_hamburg',
            condition: function(Q) { return Q.kpd_r_hamburg; }
          },
          {
            id: 'sapd', legend: 'SAPD', name: 'SAPD', 
            qualityKey: 'sapd_r_hamburg',
            condition: function(Q) { return Q.sapd_formed && Q.sapd_r_hamburg; }
          },
          {
            id: 'uspd', legend: 'USPD', name: 'USPD',
            qualityKey: 'uspd_r_hamburg',
            condition: function(Q) { return Q.uspd_r_hamburg; }
          },
          {
            id: 'spd', legend: 'SPD', name: 'SPD', 
            qualityKey: 'spd_r_hamburg',
            condition: function(Q) { return Q.spd_r_hamburg; }
          },
          {
            id: 'aspd', legend: 'ASPD', name: 'ASPD', 
            qualityKey: 'aspd_r_hamburg',
            condition: function(Q) { return Q.aspd_r_hamburg; }
          },
          {
            id: 'ddp', 
            legend: function(Q) { return Q.ddp_name; },
            name: function(Q) { return Q.ddp_name; },
            qualityKey: 'ddp_r_hamburg',
            condition: function(Q) { return Q.ddp_r_hamburg && !Q.lvp_formed; }
          },
          {
            id: 'lvp', legend: 'LVP', name: 'LVP',
            qualityKey: 'lvp_r_hamburg',
            condition: function(Q) { return Q.lvp_r_hamburg && Q.lvp_formed; }
          },
          {
            id: 'other', legend: 'Other', name: 'Others',
            qualityKey: 'true_other_r_hamburg',
            condition: function(Q) { return Q.true_other_r_hamburg; }
          },
          {
            id: 'z', legend: 'Z', name: 'Z',
            qualityKey: 'z_r_hamburg',
            condition: function(Q) { return Q.z_r_hamburg; }
          },
          {
            id: 'wp', legend: 'WP', name: 'WP',
            qualityKey: 'wp_r_hamburg',
            condition: function(Q) { return Q.wp_r_hamburg; }
          },
          {
            id: 'dvp', legend: 'DVP', name: 'DVP',
            qualityKey: 'dvp_r_hamburg',
            condition: function(Q) { return Q.dvp_r_hamburg && !Q.lvp_formed && Q.dvp_exist; }
          },
          {
            id: 'csvd', legend: 'CSVD', name: 'CSVD',
            qualityKey: 'csvd_r_hamburg',
            condition: function(Q) { return Q.csvd_exists && Q.csvd_r_hamburg; }
          },
          {
            id: 'kvp', legend: 'KVP', name: 'KVP',
            qualityKey: 'kvp_r_hamburg',
            condition: function(Q) { return Q.kvp_formed && Q.kvp_r_hamburg; }
          },
          {
            id: 'dnvp', legend: 'DNVP', name: 'DNVP', 
            qualityKey: 'dnvp_r_hamburg',
            condition: function(Q) { return Q.dnvp_r_hamburg; }
          },
          {
            id: 'vrp', legend: 'VRP', name: 'VRP',
            qualityKey: 'vrp_r_hamburg',
            condition: function(Q) { return Q.vrp_r_hamburg; }
          },
          {
            id: 'dnf', legend: 'DNF', name: 'DNF',
            qualityKey: 'dnf_r_hamburg',
            condition: function(Q) { return Q.dnf_formed && Q.dnf_r_hamburg; }
          },
          {
            id: 'nsfb', legend: 'NSFB', name: 'NSFB', 
            qualityKey: 'nsfb_r_hamburg',
            condition: function(Q) { return Q.nsfb_r_hamburg; }
          },
          {
            id: 'nsdap', legend: 'NSDAP', name: 'NSDAP', 
            qualityKey: 'nsdap_r_hamburg',
            condition: function(Q) { return Q.nsdap_r_hamburg; }
          }
        ]
      },

      
       bremen: {
        totalSeatsKey: 'bremen_seats',
        conditionalParties: [
          {
            id: 'kpd', legend: 'KPD', name: 'KPD', 
            qualityKey: 'kpd_r_bremen',
            condition: function(Q) { return Q.kpd_r_bremen; }
          },
          {
            id: 'sapd', legend: 'SAPD', name: 'SAPD', 
            qualityKey: 'sapd_r_bremen',
            condition: function(Q) { return Q.sapd_formed && Q.sapd_r_bremen; }
          },
          {
            id: 'uspd', legend: 'USPD', name: 'USPD',
            qualityKey: 'uspd_r_bremen',
            condition: function(Q) { return Q.uspd_r_bremen; }
          },
          {
            id: 'spd', legend: 'SPD', name: 'SPD', 
            qualityKey: 'spd_r_bremen',
            condition: function(Q) { return Q.spd_r_bremen; }
          },
          {
            id: 'aspd', legend: 'ASPD', name: 'ASPD', 
            qualityKey: 'aspd_r_bremen',
            condition: function(Q) { return Q.aspd_r_bremen; }
          },
          {
            id: 'ddp', 
            legend: function(Q) { return Q.ddp_name; },
            name: function(Q) { return Q.ddp_name; },
            qualityKey: 'ddp_r_bremen',
            condition: function(Q) { return Q.ddp_r_bremen && !Q.lvp_formed; }
          },
          {
            id: 'lvp', legend: 'LVP', name: 'LVP',
            qualityKey: 'lvp_r_bremen',
            condition: function(Q) { return Q.lvp_r_bremen && Q.lvp_formed; }
          },
          {
            id: 'z', legend: 'Z', name: 'Z',
            qualityKey: 'z_r_bremen',
            condition: function(Q) { return Q.z_r_bremen; }
          },
          {
            id: 'hb', legend: 'HB', name: 'HB',
            qualityKey: 'hb_r_bremen',
            condition: function(Q) { return Q.hb_r_bremen; }
          },
          {
            id: 'other', legend: 'Other', name: 'Others',
            qualityKey: 'true_other_r_bremen',
            condition: function(Q) { return Q.true_other_r_bremen; }
          },
          {
            id: 'wp', legend: 'WP', name: 'WP',
            qualityKey: 'wp_r_bremen',
            condition: function(Q) { return Q.wp_r_bremen; }
          },
          {
            id: 'dvp', legend: 'DVP', name: 'DVP',
            qualityKey: 'dvp_r_bremen',
            condition: function(Q) { return Q.dvp_r_bremen && !Q.lvp_formed && Q.dvp_exist; }
          },
          {
            id: 'csvd', legend: 'CSVD', name: 'CSVD',
            qualityKey: 'csvd_r_bremen',
            condition: function(Q) { return Q.csvd_exists && Q.csvd_r_bremen }
          },
          {
            id: 'vrp', legend: 'VRP', name: 'VRP',
            qualityKey: 'vrp_r_bremen',
            condition: function(Q) { return Q.vrp_r_bremen; }
          },
          {
            id: 'kvp', legend: 'KVP', name: 'KVP',
            qualityKey: 'kvp_r_bremen',
            condition: function(Q) { return Q.kvp_formed && Q.kvp_r_bremen; }
          },
          {
            id: 'dnvp', legend: 'DNVP', name: 'DNVP', 
            qualityKey: 'dnvp_r_bremen',
            condition: function(Q) { return Q.dnvp_r_bremen; }
          },
          {
            id: 'dnf', legend: 'DNF', name: 'DNF',
            qualityKey: 'dnf_r_bremen',
            condition: function(Q) { return Q.dnf_formed && Q.dnf_r_bremen; }
          },
          {
            id: 'nsfb', legend: 'NSFB', name: 'NSFB', 
            qualityKey: 'nsfb_r_bremen',
            condition: function(Q) { return Q.nsfb_r_bremen; }
          },
          {
            id: 'nsdap', legend: 'NSDAP', name: 'NSDAP', 
            qualityKey: 'nsdap_r_bremen',
            condition: function(Q) { return Q.nsdap_r_bremen; }
          }
        ]
      },


         prussia: {
        totalSeatsKey: 'prussia_seats',
        conditionalParties: [
          {
            id: 'kpd', legend: 'KPD', name: 'KPD', 
            qualityKey: 'kpd_r_prussia',
            condition: function(Q) { return Q.kpd_r_prussia; }
          },
          {
            id: 'kag', legend: 'KAG', name: 'KAG', 
            qualityKey: 'kag_r_prussia',
            condition: function(Q) { return Q.kag_r_prussia; }
          },
          {
            id: 'sapd', legend: 'SAPD', name: 'SAPD', 
            qualityKey: 'sapd_r_prussia',
            condition: function(Q) { return Q.sapd_formed && Q.sapd_r_prussia; }
          },
          {
            id: 'uspd', legend: 'USPD', name: 'USPD',
            qualityKey: 'uspd_r_prussia',
            condition: function(Q) { return Q.uspd_r_prussia; }
          },
          {
            id: 'spd', legend: 'SPD', name: 'SPD', 
            qualityKey: 'spd_r_prussia',
            condition: function(Q) { return Q.spd_r_prussia; }
          },
          {
            id: 'right_spd', legend: 'I', name: 'I', 
            qualityKey: 'right_spd_r_prussia',
            condition: function(Q) { return Q.right_spd_r_prussia; }
          },
          {
            id: 'aspd', legend: 'ASPD', name: 'ASPD', 
            qualityKey: 'aspd_r_prussia',
            condition: function(Q) { return Q.aspd_r_prussia; }
          },
          {
            id: 'ddp', 
            legend: function(Q) { return Q.ddp_name; },
            name: function(Q) { return Q.ddp_name; },
            qualityKey: 'ddp_r_prussia',
            condition: function(Q) { return Q.ddp_r_prussia && !Q.lvp_formed; }
          },
          {
            id: 'lvp', legend: 'LVP', name: 'LVP',
            qualityKey: 'lvp_r_prussia',
            condition: function(Q) { return Q.lvp_r_prussia && Q.lvp_formed; }
          },
          {
            id: 'z', legend: 'Z', name: 'Z',
            qualityKey: 'z_r_prussia',
            condition: function(Q) { return Q.z_r_prussia; }
          },
          {
            id: 'dvp', legend: 'DVP', name: 'DVP',
            qualityKey: 'dvp_r_prussia',
            condition: function(Q) { return Q.dvp_r_prussia && !Q.lvp_formed && Q.dvp_exist; }
          },
          {
            id: 'other', legend: 'Other', name: 'Others',
            qualityKey: 'other_r_prussia',
            condition: function(Q) { return Q.other_r_prussia; }
          },
          {
            id: 'wp', legend: 'WP', name: 'WP',
            qualityKey: 'wp_r_prussia',
            condition: function(Q) { return Q.wp_r_prussia; }
          },
          {
            id: 'vrp', legend: 'VRP', name: 'VRP',
            qualityKey: 'vrp_r_prussia',
            condition: function(Q) { return Q.vrp_r_prussia }
          },
          {
            id: 'farm3', legend: 'CNBL', name: 'CNBL',
            qualityKey: 'cnbl_r_prussia',
            condition: function(Q) { return Q.cnbl_r_prussia; }
          },{
            id: 'csvd', legend: 'CSVD', name: 'CSVD',
            qualityKey: 'csvd_r_prussia',
            condition: function(Q) { return Q.csvd_exists && Q.csvd_r_prussia; }
          },
          {
            id: 'kvp', legend: 'KVP', name: 'KVP',
            qualityKey: 'kvp_r_saxony',
            condition: function(Q) { return Q.kvp_formed && Q.kvp_r_saxony; }
          },
          {
            id: 'dnvp', legend: 'DNVP', name: 'DNVP', 
            qualityKey: 'dnvp_r_prussia',
            condition: function(Q) { return Q.dnvp_r_prussia; }
          },
          {
            id: 'dnf', legend: 'DNF', name: 'DNF',
            qualityKey: 'dnf_r_prussia',
            condition: function(Q) { return Q.dnf_formed && Q.dnf_r_prussia; }
          },
          {
            id: 'dvfp', legend: 'DVFP', name: 'DVFP', 
            qualityKey: 'dvfp_r_prussia',
            condition: function(Q) { return Q.dvfp_r_prussia; }
          },
          {
            id: 'nsfb', legend: 'NSFB', name: 'NSFB', 
            qualityKey: 'nsfb_r_prussia',
            condition: function(Q) { return Q.nsfb_r_prussia; }
          },
          {
            id: 'nsdap', legend: 'NSDAP', name: 'NSDAP', 
            qualityKey: 'nsdap_r_prussia',
            condition: function(Q) { return Q.nsdap_r_prussia; }
          }
        ]
      },

      oldenburg: {
        totalSeatsKey: 'oldenburg_seats',
        conditionalParties: [
          {
            id: 'kpd', legend: 'KPD', name: 'KPD', 
            qualityKey: 'kpd_r_oldenburg',
            condition: function(Q) { return Q.kpd_r_oldenburg; }
          },
          {
            id: 'sapd', legend: 'SAPD', name: 'SAPD', 
            qualityKey: 'sapd_r_oldenburg',
            condition: function(Q) { return Q.sapd_formed && Q.sapd_r_oldenburg; }
          },
          {
            id: 'uspd', legend: 'USPD', name: 'USPD',
            qualityKey: 'uspd_r_oldenburg',
            condition: function(Q) { return Q.uspd_r_oldenburg; }
          },
          {
            id: 'spd', legend: 'SPD', name: 'SPD', 
            qualityKey: 'spd_r_oldenburg',
            condition: function(Q) { return Q.spd_r_oldenburg; }
          },
          {
            id: 'ddp', 
            legend: function(Q) { return Q.ddp_name; },
            name: function(Q) { return Q.ddp_name; },
            qualityKey: 'ddp_r_oldenburg',
            condition: function(Q) { return Q.ddp_r_oldenburg && !Q.lvp_formed; }
          },
          {
            id: 'lvp', legend: 'LVP', name: 'LVP',
            qualityKey: 'lvp_r_oldenburg',
            condition: function(Q) { return Q.lvp_r_oldenburg && Q.lvp_formed; }
          },
          {
            id: 'z', legend: 'Z', name: 'Z',
            qualityKey: 'z_r_oldenburg',
            condition: function(Q) { return Q.z_r_oldenburg; }
          },
          {
            id: 'dvp', legend: 'DVP', name: 'DVP',
            qualityKey: 'dvp_r_oldenburg',
            condition: function(Q) { return Q.dvp_r_oldenburg && !Q.lvp_formed && Q.dvp_exist; }
          },
          {
            id: 'other', legend: 'Other', name: 'Others',
            qualityKey: 'true_other_r_oldenburg',
            condition: function(Q) { return Q.true_other_r_oldenburg; }
          },
          {
            id: 'wp', legend: 'WP', name: 'WP',
            qualityKey: 'wp_r_oldenburg',
            condition: function(Q) { return Q.wp_r_oldenburg; }
          },
          {
            id: 'kvp', legend: 'KVP', name: 'KVP',
            qualityKey: 'kvp_r_oldenburg',
            condition: function(Q) { return Q.kvp_formed && Q.kvp_r_oldenburg; }
          },
          {
            id: 'farm3', legend: 'Farmers', name: 'Farmers',
            qualityKey: 'farm_r_oldenburg',
            condition: function(Q) { return Q.farm_r_oldenburg; }
          },
          {
            id: 'csvd', legend: 'CSVD', name: 'CSVD',
            qualityKey: 'csvd_r_oldenburg',
            condition: function(Q) { return Q.csvd_exists && Q.csvd_r_oldenburg; }
          },
          {
            id: 'rl', legend: 'Landesblock', name: 'Landesblock', 
            qualityKey: 'rl_r_oldenburg',
            condition: function(Q) { return Q.rl_r_oldenburg; }
          },
          {
            id: 'farm2', legend: 'CNBL', name: 'CNBL',
            qualityKey: 'cnbl_r_oldenburg',
            condition: function(Q) { return Q.cnbl_exists && Q.cnbl_r_oldenburg; }
          },
          {
            id: 'dnvp', legend: 'DNVP', name: 'DNVP', 
            qualityKey: 'dnvp_r_oldenburg',
            condition: function(Q) { return Q.dnvp_r_oldenburg; }
          },
          {
            id: 'farm2', legend: 'LB', name: 'LB',
            qualityKey: 'lb_r_oldenburg',
            condition: function(Q) { return Q.lb_r_oldenburg; }
          },
          {
            id: 'dnf', legend: 'DNF', name: 'DNF',
            qualityKey: 'dnf_r_oldenburg',
            condition: function(Q) { return Q.dnf_formed && Q.dnf_r_oldenburg; }
          },
          {
            id: 'dvfp', legend: 'DVFP', name: 'DVFP', 
            qualityKey: 'dvfp_r_oldenburg',
            condition: function(Q) { return Q.dvfp_r_oldenburg; }
          },
          {
            id: 'nsfb', legend: 'NSFB', name: 'NSFB', 
            qualityKey: 'nsfb_r_oldenburg',
            condition: function(Q) { return Q.nsfb_r_oldenburg; }
          },
          {
            id: 'nsdap', legend: 'NSDAP', name: 'NSDAP', 
            qualityKey: 'nsdap_r_oldenburg',
            condition: function(Q) { return Q.nsdap_r_oldenburg; }
          }
        ]
      },

lippe: {
  totalSeatsKey: 'lippe_seats',
  conditionalParties: [
    {
      id: 'kpd', legend: 'KPD', name: 'KPD',
      qualityKey: 'kpd_r_lippe',
      condition: function(Q) { return Q.kpd_r_lippe; }
    },
    {
      id: 'uspd', legend: 'USPD', name: 'USPD',
      qualityKey: 'uspd_r_lippe',
      condition: function(Q) { return Q.uspd_r_lippe; }
    },
    {
      id: 'spd', legend: 'SPD', name: 'SPD',
      qualityKey: 'spd_r_lippe',
      condition: function(Q) { return Q.spd_r_lippe; }
    },
    {
      id: 'ddp',
      legend: function(Q) { return Q.ddp_name; },
      name: function(Q) { return Q.ddp_name; },
      qualityKey: 'ddp_r_lippe',
      condition: function(Q) { return Q.ddp_r_lippe; }
    },
    {
      id: 'lvp', legend: 'LVP', name: 'LVP',
      qualityKey: 'lvp_r_lippe',
      condition: function(Q) { return Q.lvp_r_lippe; }
    },
    {
      id: 'other', legend: 'Other', name: 'Others',
      qualityKey: 'true_other_r_lippe',
      condition: function(Q) { return Q.true_other_r_lippe; }
    },
    {
      id: 'dvp', legend: 'DVP', name: 'DVP',
      qualityKey: 'dvp_r_lippe',
      condition: function(Q) { return Q.dvp_r_lippe; }
    },
    {
      id: 'wp', legend: 'WP', name: 'WP',
      qualityKey: 'wp_r_lippe',
      condition: function(Q) { return Q.wp_r_lippe; }
    },
    {
      id: 'vrp', legend: 'VRP', name: 'VRP',
      qualityKey: 'vrp_r_lippe',
      condition: function(Q) { return Q.vrp_r_lippe; }
    },
    {
      id: 'csvd', legend: 'CSVD', name: 'CSVD',
      qualityKey: 'csvd_r_lippe',
      condition: function(Q) { return Q.csvd_r_lippe; }
    },
    {
      id: 'farm3', legend: 'CNBL', name: 'CNBL',
      qualityKey: 'farm_r_lippe',
      condition: function(Q) { return Q.cnbl_r_lippe; }
    },
    {
      id: 'dnvp', legend: 'DNVP', name: 'DNVP',
      qualityKey: 'dnvp_r_lippe',
      condition: function(Q) { return Q.dnvp_r_lippe; }
    },
    {
      id: 'nsfb', legend: 'NSFB', name: 'NSFB',
      qualityKey: 'nsfb_r_lippe',
      condition: function(Q) { return Q.nsfb_r_lippe; }
    },
    {
      id: 'nsdap', legend: 'NSDAP', name: 'NSDAP',
      qualityKey: 'nsdap_r_lippe',
      condition: function(Q) { return Q.nsdap_r_lippe; }
    }
  ]
},


     schaum_lippe: {
  totalSeatsKey: 'schaum_lippe_seats',
  conditionalParties: [
    {
      id: 'kpd', legend: 'KPD', name: 'KPD',
      qualityKey: 'kpd_r_schaumburg_lippe',
      condition: function(Q) { return Q.kpd_r_schaumburg_lippe; }
    },
    {
      id: 'uspd', legend: 'USPD', name: 'USPD',
      qualityKey: 'uspd_r_schaumburg_lippe',
      condition: function(Q) { return Q.uspd_r_schaumburg_lippe; }
    },
    {
      id: 'spd', legend: 'SPD', name: 'SPD',
      qualityKey: 'spd_r_schaumburg_lippe',
      condition: function(Q) { return Q.spd_r_schaumburg_lippe; }
    },
    {
      id: 'ddp',
      legend: function(Q) { return Q.ddp_name; },
      name: function(Q) { return Q.ddp_name; },
      qualityKey: 'ddp_r_schaumburg_lippe',
      condition: function(Q) { return Q.ddp_r_schaumburg_lippe; }
    },
    {
      id: 'lvp', legend: 'LVP', name: 'LVP',
      qualityKey: 'lvp_r_schaumburg_lippe',
      condition: function(Q) { return Q.lvp_r_schaumburg_lippe; }
    },
    {
      id: 'aspd', legend: 'HB', name: 'HB',
      qualityKey: 'hb_r_schaumburg_lippe',
      condition: function(Q) { return Q.hb_r_schaumburg_lippe; }
    },
    {
      id: 'dvp', legend: 'DVP', name: 'DVP',
      qualityKey: 'dvp_r_schaumburg_lippe',
      condition: function(Q) { return Q.dvp_r_schaumburg_lippe; }
    },
    {
      id: 'other', legend: 'Other', name: 'Others',
      qualityKey: 'true_other_r_schaumburg_lippe',
      condition: function(Q) { return Q.true_other_r_schaumburg_lippe; }
    },
    {
      id: 'farm2', legend: 'LB', name: 'LB',
      qualityKey: 'lb_r_schaumburg_lippe',
      condition: function(Q) { return Q.lb_r_schaumburg_lippe; }
    },
    {
      id: 'farm3', legend: 'CNBL', name: 'CNBL',
      qualityKey: 'cnbl_r_schaumburg_lippe',
      condition: function(Q) { return Q.cnbl_r_schaumburg_lippe; }
    },
    {
      id: 'dnvp', legend: 'DNVP', name: 'DNVP',
      qualityKey: 'dnvp_r_schaumburg_lippe',
      condition: function(Q) { return Q.dnvp_r_schaumburg_lippe; }
    },
    
    {
      id: 'rl', legend: 'RL', name: 'Rl',
      qualityKey: 'rl_r_schaumburg_lippe',
      condition: function(Q) { return Q.rl_r_schaumburg_lippe; }
    },
    {
      id: 'nsfb', legend: 'NSFB', name: 'NSFB',
      qualityKey: 'nsfb_r_schaumburg_lippe',
      condition: function(Q) { return Q.nsfb_r_schaumburg_lippe; }
    },
    {
      id: 'nsdap', legend: 'NSDAP', name: 'NSDAP',
      qualityKey: 'nsdap_r_schaumburg_lippe',
      condition: function(Q) { return Q.nsdap_r_schaumburg_lippe; }
    }
  ]
},


anhalt: {
  totalSeatsKey: 'anhalt_seats',
  conditionalParties: [
    {
      id: 'kpd',
      legend: 'KPD',
      name: 'KPD',
      qualityKey: 'kpd_r_anhalt',
      condition: function(Q) { return Q.kpd_r_anhalt; }
    },
    {
      id: 'sapd',
      legend: 'SAPD',
      name: 'SAPD',
      qualityKey: 'sapd_r_anhalt',
      condition: function(Q) { return Q.sapd_r_anhalt; }
    },
    {
      id: 'uspd',
      legend: 'USPD',
      name: 'USPD',
      qualityKey: 'uspd_r_anhalt',
      condition: function(Q) { return Q.uspd_r_anhalt; }
    },
    {
      id: 'spd',
      legend: 'SPD',
      name: 'SPD',
      qualityKey: 'spd_r_anhalt',
      condition: function(Q) { return Q.spd_r_anhalt; }
    },
    {
      id: 'ddp',
      legend: function(Q) { return Q.ddp_name; },
      name: function(Q) { return Q.ddp_name; },
      qualityKey: 'ddp_r_anhalt',
      condition: function(Q) { return Q.ddp_r_anhalt; }
    },
    {
      id: 'lvp',
      legend: 'LVP',
      name: 'LVP',
      qualityKey: 'lvp_r_anhalt',
      condition: function(Q) { return Q.lvp_r_anhalt; }
    },
    {
      id: 'z',
      legend: 'Z',
      name: 'Z',
      qualityKey: 'z_r_anhalt',
      condition: function(Q) { return Q.z_r_anhalt; }
    },
    {
      id: 'kag',
      legend: 'Land Reform',
      name: 'Land Reform',
      qualityKey: 'lr_r_anhalt',
      condition: function(Q) { return Q.lr_r_anhalt; }
    },
    {
      id: 'dvp',
      legend: 'DVP',
      name: 'DVP',
      qualityKey: 'dvp_r_anhalt',
      condition: function(Q) { return Q.dvp_r_anhalt; }
    },
    {
      id: 'other',
      legend: 'Other',
      name: 'Others',
      qualityKey: 'true_other_r_anhalt',
      condition: function(Q) { return Q.true_other_r_anhalt; }
    },
    {
      id: 'kvp',
      legend: 'KVP',
      name: 'KVP',
      qualityKey: 'kvp_r_anhalt',
      condition: function(Q) { return Q.kvp_r_anhalt; }
    },
    {
      id: 'rl',
      legend: 'Volksgemeinschaft',
      name: 'Volksgemeinschaft',
      qualityKey: 'vg_r_anhalt',
      condition: function(Q) { return Q.vg_r_anhalt; }
    },
    {
      id: 'wp',
      legend: 'WP',
      name: 'WP',
      qualityKey: 'wp_r_anhalt',
      condition: function(Q) { return Q.wp_r_anhalt; }
    },
    {
      id: 'farm2',
      legend: 'Farm',
      name: 'Farm',
      qualityKey: 'farm_r_anhalt',
      condition: function(Q) { return Q.farm_r_anhalt; }
    },
    {
      id: 'dnvp',
      legend: 'DNVP',
      name: 'DNVP',
      qualityKey: 'dnvp_r_anhalt',
      condition: function(Q) { return Q.dnvp_r_anhalt; }
    },
    {
      id: 'dnf',
      legend: 'DNF',
      name: 'DNF',
      qualityKey: 'dnf_r_anhalt',
      condition: function(Q) { return Q.dnf_r_anhalt; }
    },
    {
      id: 'dvfp',
      legend: 'DVFP',
      name: 'DVFP',
      qualityKey: 'dvfp_r_anhalt',
      condition: function(Q) { return Q.dvfp_r_anhalt; }
    },
    {
      id: 'nsfb',
      legend: 'NSFB',
      name: 'NSFB',
      qualityKey: 'nsfb_r_anhalt',
      condition: function(Q) { return Q.nsfb_r_anhalt; }
    },
    {
      id: 'nsdap',
      legend: 'NSDAP',
      name: 'NSDAP',
      qualityKey: 'nsdap_r_anhalt',
      condition: function(Q) { return Q.nsdap_r_anhalt; }
    }
  ]
},


      reichstag: {
  totalSeatsKey: 'reichstag_seats_for_smart_people',
             conditionalParties: [
          {
            id: 'kpd', legend: 'KPD', name: 'KPD', 
            qualityKey: 'kpd_r',
            condition: function(Q) { return Q.kpd_r; }
          },
          {
            id: 'kag', legend: 'KAG', name: 'KAG', 
            qualityKey: 'kag_r',
            condition: function(Q) { return Q.kag_r; }
          },
          {
            id: 'sapd', legend: 'SAPD', name: 'SAPD', 
            qualityKey: 'sapd_r',
            condition: function(Q) { return Q.sapd_formed && Q.sapd_r; }
          },
          {
            id: 'uspd', legend: 'USPD', name: 'USPD',
            qualityKey: 'uspd_r',
            condition: function(Q) { return Q.uspd_r; }
          },
          {
            id: 'spd', legend: 'SPD', name: 'SPD', 
            qualityKey: 'spd_r',
            condition: function(Q) { return Q.spd_r; }
          },
          {
            id: 'right_spd', legend: 'I', name: 'I', 
            qualityKey: 'right_spd_r',
            condition: function(Q) { return Q.right_spd_r; }
          },
          {
            id: 'aspd', legend: 'ASPD', name: 'ASPD', 
            qualityKey: 'aspd_r',
            condition: function(Q) { return Q.aspd_r; }
          },
          {
            id: 'ddp', 
            legend: function(Q) { return Q.ddp_name; },
            name: function(Q) { return Q.ddp_name; },
            qualityKey: 'ddp_r',
            condition: function(Q) { return Q.ddp_r && !Q.lvp_formed; }
          },
               {
            id: 'farm', legend: 'DBP', name: 'DBP',
            qualityKey: 'dbp_r',
            condition: function(Q) { return Q.dbp_r; }
               },
               {
            id: 'lvp', legend: 'LVP', name: 'LVP',
            qualityKey: 'lvp_r',
            condition: function(Q) { return Q.lvp_r && Q.lvp_formed; }
          },
          {
            id: 'z', legend: 'Z', name: 'Z',
            qualityKey: 'z_minus_bvp_r',
            condition: function(Q) { return Q.z_minus_bvp_r; }
          },
               {
            id: 'bvp', legend: 'BVP', name: 'BVP',
            qualityKey: 'bvp_r',
            condition: function(Q) { return Q.bvp_r; }
          },
                   {
            id: 'dhp', legend: 'DHP', name: 'DHP',
            qualityKey: 'dhp_r',
            condition: function(Q) { return Q.dhp_r; }
          },
          {
            id: 'dvp', legend: 'DVP', name: 'DVP',
            qualityKey: 'dvp_r',
            condition: function(Q) { return Q.dvp_r && !Q.lvp_formed && Q.dvp_exist; }
          },
          {
            id: 'other', legend: 'Other', name: 'Others',
            qualityKey: 'true_other_r',
            condition: function(Q) { return Q.other_r; }
          },
          {
            id: 'wp', legend: 'WP', name: 'WP',
            qualityKey: 'wp_r',
            condition: function(Q) { return Q.wp_r; }
          },
          {
            id: 'vrp', legend: 'VRP', name: 'VRP',
            qualityKey: 'vrp_r',
            condition: function(Q) { return Q.vrp_r }
          },
          {
            id: 'farm3', legend: 'CNBL', name: 'CNBL',
            qualityKey: 'cnbl_r',
            condition: function(Q) { return Q.cnbl_r; }
          }, 
          {
            id: 'csvd', legend: 'CSVD', name: 'CSVD',
            qualityKey: 'csvd_r',
            condition: function(Q) { return Q.csvd_exists && Q.csvd_r; }
          },
          {
            id: 'kvp', legend: 'KVP', name: 'KVP',
            qualityKey: 'kvp_r',
            condition: function(Q) { return Q.kvp_formed && Q.kvp_r; }
          },
            {
            id: 'farm2', legend: 'LB', name: 'LB',
            qualityKey: 'lb_r',
            condition: function(Q) { return Q.lb_r; }
          }, 
          {
            id: 'dnvp', legend: 'DNVP', name: 'DNVP', 
            qualityKey: 'dnvp_r',
            condition: function(Q) { return Q.dnvp_r; }
          },
          {
            id: 'dnf', legend: 'DNF', name: 'DNF',
            qualityKey: 'dnf_r',
            condition: function(Q) { return Q.dnf_formed && Q.dnf_r; }
          },
          {
            id: 'dvfp', legend: 'DVFP', name: 'DVFP', 
            qualityKey: 'dvfp_r',
            condition: function(Q) { return Q.dvfp_r; }
          },
               {
            id: 'dtsp', legend: 'DtSP', name: 'DtSP', 
            qualityKey: 'dtsp_r',
            condition: function(Q) { return Q.dtsp_r; }
          },
          {
            id: 'nsfb', legend: 'NSFB', name: 'NSFB', 
            qualityKey: 'nsfb_r',
            condition: function(Q) { return Q.nsfb_r; }
          },
          {
            id: 'nsdap', legend: 'NSDAP', name: 'NSDAP', 
            qualityKey: 'nsdap_r',
            condition: function(Q) { return Q.nsdap_r; }
          }
        ]
      },


          reichsrat: {
  totalSeatsKey: 'total_reichsrat_seats',
             conditionalParties: [
          {
            id: 'kpd', legend: 'KPD', name: 'KPD', 
            qualityKey: 'kpd_r_reichsrat',
            condition: function(Q) { return Q.kpd_r_reichsrat; }
          },
               {
            id: 'pcf', legend: 'KPD', name: 'KPD', 
            qualityKey: 'left_r_reichsrat',
            condition: function(Q) { return Q.left_r_reichsrat; }
          },
               {
            id: 'socdem', legend: 'KPD', name: 'KPD', // legend and name don't matter anyways, lol
            qualityKey: 'socdem_r_reichsrat',
            condition: function(Q) { return Q.socdem_r_reichsrat; }
          },
            {
            id: 'spd', legend: 'KPD', name: 'KPD', 
            qualityKey: 'spd_r_reichsrat',
            condition: function(Q) { return Q.spd_r_reichsrat; }
          },
             {
            id: 'popfront', legend: 'KPD', name: 'KPD', 
            qualityKey: 'popular_front_r_reichsrat',
            condition: function(Q) { return Q.popular_front_r_reichsrat; }
          },
               {
            id: 'progressive', legend: 'KPD', name: 'KPD', 
            qualityKey: 'progressive_r_reichsrat',
            condition: function(Q) { return Q.progressive_r_reichsrat; }
          },
               {
            id: 'weimar', legend: 'KPD', name: 'KPD', 
            qualityKey: 'weimar_r_reichsrat',
            condition: function(Q) { return Q.weimar_r_reichsrat; }
          },
               {
            id: 'soclib', legend: 'KPD', name: 'KPD', 
            qualityKey: 'soc_lib_r_reichsrat',
            condition: function(Q) { return Q.soc_lib_r_reichsrat; }
          },
               {
            id: 'soccath', legend: 'KPD', name: 'KPD', 
            qualityKey: 'soc_christ_r_reichsrat',
            condition: function(Q) { return Q.soc_christ_r_reichsrat; }
          },
               {
            id: 'notbvp', legend: 'KPD', name: 'KPD', 
            qualityKey: 'anti_bvp_r_reichsrat',
            condition: function(Q) { return Q.anti_bvp_r_reichsrat; }
          },
               {
            id: 'social_agrarian', legend: 'KPD', name: 'KPD', 
            qualityKey: 'soc_ag_r_reichsrat',
            condition: function(Q) { return Q.soc_ag_r_reichsrat; }
          },
               {
            id: 'grand', legend: 'KPD', name: 'KPD', 
            qualityKey: 'grand_r_reichsrat',
            condition: function(Q) { return Q.grand_r_reichsrat; }
          },
               {
            id: 'national_social_liberal', legend: 'KPD', name: 'KPD', 
            qualityKey: 'nat_lib_r_reichsrat',
            condition: function(Q) { return Q.nat_lib_r_reichsrat; }
          },
                   {
            id: 'other', legend: 'KPD', name: 'KPD', 
            qualityKey: 'bourgeois_r_reichsrat',
            condition: function(Q) { return Q.bourgeois_r_reichsrat; }
          },
                   {
            id: 'bvp', legend: 'KPD', name: 'KPD', 
            qualityKey: 'bvp_r_reichsrat',
            condition: function(Q) { return Q.bvp_r_reichsrat; }
          },
          {
            id: 'social_monarchist', legend: 'KPD', name: 'KPD', 
            qualityKey: 'soc_mon_r_reichsrat',
            condition: function(Q) { return Q.soc_mon_r_reichsrat; }
          },
                {
            id: 'social_fascist', legend: 'KPD', name: 'KPD', 
            qualityKey: 'soc_fat_r_reichsrat',
            condition: function(Q) { return Q.soc_fat_r_reichsrat; }
          },
                {
            id: 'bourgeois_right', legend: 'KPD', name: 'KPD', 
            qualityKey: 'bourgeois_right_r_reichsrat',
            condition: function(Q) { return Q.bourgeois_right_r_reichsrat; }
          },
                {
            id: 'rl', legend: 'KPD', name: 'KPD', 
            qualityKey: 'far_right_r_reichsrat',
            condition: function(Q) { return Q.far_right_r_reichsrat; }
          },
          {
            id: 'nsdap', legend: 'NSDAP', name: 'NSDAP', 
            qualityKey: 'nsdap_r_reichsrat',
            condition: function(Q) { return Q.nsdap_r_reichsrat; }
          }
        ]
      },


   france_senat: {
  totalSeatsKey: 'french_senat_seats',
  conditionalParties: [
    {
      id: 'sfio',
      legend: 'Social',
      name: 'Social',
      qualityKey: 'senat_socs_r',
      condition: function(Q) { return Q.senat_socs_r; }
    },
    {
      id: 'prs',
      legend: 'Rad',
      name: 'Rad',
      qualityKey: 'senat_rads_r',
      condition: function(Q) { return Q.senat_rads_r; }
    },
    {
      id: 'ad',
      legend: 'Reps',
      name: 'Reps',
      qualityKey: 'senat_reps_r',
      condition: function(Q) { return Q.senat_reps_r; }
    },
    {
      id: 'fr',
      legend: 'RR',
      name: 'RR',
      qualityKey: 'senat_droit_r',
      condition: function(Q) { return Q.senat_droit_r; }
    },
    {
      id: 'fr2',
      legend: 'Cons',
      name: 'Cons',
      qualityKey: 'senat_cons_r',
      condition: function(Q) { return Q.senat_cons_r; }
    }
  ]
},

        france_assembly: {
  totalSeatsKey: 'french_assembly_seats',
  conditionalParties: [
    {
      id: 'pcf',
      legend: 'PCF',
      name: 'PCF',
      qualityKey: 'pcf_assembly_r',
      condition: function(Q) { return Q.pcf_assembly_r; }
    },
    {
      id: 'sfio',
      legend: 'SFIO',
      name: 'SFIO',
      qualityKey: 'sfio_assembly_r',
      condition: function(Q) { return Q.sfio_assembly_r; }
    },
    {
      id: 'prs',
      legend: 'PRS',
      name: 'PRS',
      qualityKey: 'prs_assembly_r',
      condition: function(Q) { return Q.prs_assembly_r; }
    },
    {
      id: 'rad',
      legend: 'PRRRS',
      name: 'PRRRS',
      qualityKey: 'prrrs_assembly_r',
      condition: function(Q) { return Q.prrrs_assembly_r; }
    },
    {
      id: 'rad2',
      legend: 'IndepRads',
      name: 'IndepRads',
      qualityKey: 'i_rad_assembly_r',
      condition: function(Q) { return Q.i_rad_assembly_r; }
    },
    {
      id: 'ad',
      legend: 'AD',
      name: 'AD',
      qualityKey: 'ad_assembly_r',
      condition: function(Q) { return Q.ad_assembly_r; }
    },
     {
      id: 'pdp',
      legend: 'PDP',
      name: 'PDP',
      qualityKey: 'pdp_assembly_r',
      condition: function(Q) { return Q.pdp_assembly_r; }
    },
    {
      id: 'fr',
      legend: 'FR',
      name: 'FR',
      qualityKey: 'fr_assembly_r',
      condition: function(Q) { return Q.fr_assembly_r; }
    },
    {
      id: 'fr2',
      legend: 'Cons',
      name: 'Cons',
      qualityKey: 'cons_assembly_r',
      condition: function(Q) { return Q.cons_assembly_r; }
    }
  ]
},



      italy: {
  totalSeatsKey: 'italian_parliament_seats',
  conditionalParties: [
    {
      id: 'pcf',
      legend: 'PCI',
      name: 'PCI',
      qualityKey: 'it_pci_seats',
      condition: function(Q) { return Q.it_pci_seats; }
    },
    {
      id: 'psi',
      legend: 'PSI',
      name: 'PSI',
      qualityKey: 'it_psi_seats',
      condition: function(Q) { return Q.it_psi_seats; }
    },
    {
      id: 'psu',
      legend: 'PSU',
      name: 'PSU',
      qualityKey: 'it_psu_seats',
      condition: function(Q) { return Q.it_psu_seats; }
    },
    {
      id: 'pri',
      legend: 'PRI',
      name: 'PRI',
      qualityKey: 'it_pri_seats',
      condition: function(Q) { return Q.it_pri_seats; }
    },
    {
      id: 'prs',
      legend: 'PDR',
      name: 'PDR',
      qualityKey: 'it_pdr_seats',
      condition: function(Q) { return Q.it_pdr_seats; }
    },
    {
      id: 'itmin',
      legend: 'Minorities',
      name: 'Minorities',
      qualityKey: 'it_min_seats',
      condition: function(Q) { return Q.it_min_seats; }
    },
    {
      id: 'pp',
      legend: 'PP',
      name: 'PP',
      qualityKey: 'it_pp_seats',
      condition: function(Q) { return Q.it_pp_seats; }
    },
     {
      id: 'ad',
      legend: 'PLDI',
      name: 'PLDI',
      qualityKey: 'it_pldi_seats',
      condition: function(Q) { return Q.it_pldi_seats; }
    },
    {
      id: 'lassale_respect',
      legend: 'ISDP',
      name: 'ISDP',
      qualityKey: 'it_lassale_seats',
      condition: function(Q) { return Q.it_lassale_seats; }
    },
    {
      id: 'italian_other',
      legend: 'brrrrrrrrrr',
      name: 'Others',
      qualityKey: 'it_idc_seats',
      condition: function(Q) { return Q.it_idc_seats; }
    },
    {
      id: 'pl',
      legend: 'PL',
      name: 'PL',
      qualityKey: 'it_pl_seats',
      condition: function(Q) { return Q.it_pl_seats; }
    },
    {
      id: 'blocco',
      legend: 'BN',
      name: 'BN',
      qualityKey: 'it_bn_seats',
      condition: function(Q) { return Q.it_bn_seats; }
    },
    {
      id: 'pnf',
      legend: 'PNF',
      name: 'PNF',
      qualityKey: 'it_fidc_seats',
      condition: function(Q) { return Q.it_fidc_seats; }
    }
  ]
},

      ussr: {
  totalSeatsKey: 'ussr_aucs_seats',
  conditionalParties: [
    {
      id: 'pcf',
      legend: 'CPSU',
      name: 'CPSU',
      qualityKey: 'ussr_cpsu_r',
      condition: function(Q) { return Q.ussr_cpsu_r; }
    },
    {
      id: 'anarchist',
      legend: 'A',
      name: 'A',
      qualityKey: 'ussr_anarchists_r',
      condition: function(Q) { return Q.ussr_anarchists_r; }
    },
    {
      id: 'itmin',
      legend: 'Poale',
      name: 'Poale',
      qualityKey: 'ussr_poale_zion_r',
      condition: function(Q) { return Q.ussr_poale_zion_r; }
    },
    {
      id: 'lassale_respect',
      legend: 'SSPSP',
      name: 'SSPSP',
      qualityKey: 'ussr_sspsp_r',
      condition: function(Q) { return Q.ussr_sspsp_r; }
    },
    {
      id: 'independent',
      legend: 'I',
      name: 'I',
      qualityKey: 'ussr_indep_r',
      condition: function(Q) { return Q.ussr_indep_r; }
    },
     {
      id: 'psi',
      legend: 'Komosol',
      name: 'Komosol',
      qualityKey: 'ussr_komosol_r',
      condition: function(Q) { return Q.ussr_komosol_r; }
    }
  ]
},
      
      waldeck: {
        totalSeatsKey: 'waldeck_seats',
        conditionalParties: [
          {
            id: 'kpd', legend: 'KPD', name: 'KPD', 
            qualityKey: 'kpd_r_waldeck',
            condition: function(Q) { return Q.kpd_r_waldeck; }
          },
          {
            id: 'uspd', legend: 'USPD', name: 'USPD',
            qualityKey: 'uspd_r_waldeck',
            condition: function(Q) { return Q.uspd_r_waldeck; }
          },
          {
            id: 'spd', legend: 'SPD', name: 'SPD', 
            qualityKey: 'spd_r_waldeck',
            condition: function(Q) { return Q.spd_r_waldeck; }
          },
          {
            id: 'bl', legend: 'rWV', name: 'rWV', 
            qualityKey: 'rwv_r_waldeck',
            condition: function(Q) { return Q.rwv_r_waldeck; }
          },
          {
            id: 'ddp',
            legend: function(Q) { return Q.ddp_name; },
            name: function(Q) { return Q.ddp_name; },
            qualityKey: 'ddp_r_waldeck',
            condition: function(Q) { return Q.ddp_r_waldeck && !Q.lvp_formed; }
          },
          {
            id: 'lvp', legend: 'LVP', name: 'LVP',
            qualityKey: 'lvp_r_waldeck',
            condition: function(Q) { return Q.lvp_r_waldeck && Q.lvp_formed; }
          },
          {
            id: 'aspd', legend: 'HB', name: 'HB',
            qualityKey: 'hb_r_waldeck',
            condition: function(Q) { return Q.hb_r_waldeck; }
          },
          {
            id: 'hb', legend: 'WV', name: 'WV',
            qualityKey: 'wv_r_waldeck',
            condition: function(Q) { return Q.wv_r_waldeck; }
          },
          {
            id: 'dvp', legend: 'DVP', name: 'DVP',
            qualityKey: 'dvp_r_waldeck',
            condition: function(Q) { return Q.dvp_r_waldeck && !Q.lvp_formed && Q.dvp_exist; }
          },
          {
            id: 'dnvp', legend: 'DNVP', name: 'DNVP',
            qualityKey: 'dnvp_r_waldeck',
            condition: function(Q) { return Q.dnvp_r_waldeck }
          },
          {
            id: 'rl', legend: 'RL', name: 'RL',
            qualityKey: 'rl_r_waldeck',
            condition: function(Q) { return Q.rl_r_waldeck; }
          },
          {
            id: 'farm2', legend: 'LB', name: 'LB',
            qualityKey: 'other_r_waldeck',
            condition: function(Q) { return Q.other_r_waldeck; }
          },
          {
            id: 'nsdap', legend: 'NSDAP', name: 'NSDAP', 
            qualityKey: 'nsdap_r_waldeck',
            condition: function(Q) { return Q.nsdap_r_waldeck; }
          }
        ]
      }
    },

    computedData: {},
    
    
buildData: function(stateId) {
  var Q = window.dendryUI.dendryEngine.state.qualities;
  var config = this.configs[stateId];
  if (!config) return [];

  var totalSeats = config.totalSeats || 0;
  if (config.totalSeatsKey && typeof Q[config.totalSeatsKey] === 'number') {
    totalSeats = Q[config.totalSeatsKey];
  }

  var data = [];

  if (config.conditionalParties) {
    config.conditionalParties.forEach(function(party) {
      if (!party.condition(Q)) return;

      var rawValue = Q[party.qualityKey];
      if (typeof rawValue !== 'number' || isNaN(rawValue)) rawValue = 0;

      var seats;
     if (typeof party.qualityKey === 'string' && party.qualityKey.indexOf('_reichsrat') !== -1) { // thanks again for the string advice
        // unique Reichsrtat path
        seats = rawValue;
      } else {
        // All *_r_* qualities are on the 0-100 scale (as known).
        seats = Math.round((rawValue / 100) * totalSeats);
      }

      if (seats > 0) {
        data.push({
          id: party.id,
          legend: typeof party.legend === 'function' ? party.legend(Q) : party.legend,
          name: typeof party.name === 'function' ? party.name(Q) : party.name,
          seats: seats,
          color: party.color
        });
      }
    });
  }

  return data;
},
    
 renderParliament: function(stateId, container) {
  if (!container || typeof d3 === 'undefined') return;
  
  // Don't re-render if this container already has this state's chart
  if (container.getAttribute('data-parliament') === stateId) return;
  container.setAttribute('data-parliament', stateId);
  
  var data = this.buildData(stateId);
  this.computedData[stateId] = data;
  
  if (data.length === 0) return;
  
  while (container.firstChild) {
    container.removeChild(container.firstChild);
  }
  
  var width = 260;
  if (container.offsetWidth && container.offsetWidth > 10) {
    width = container.offsetWidth;
  }
  
  var height = width / 2;
  
  var svg = d3.select(container).append('svg')
    .attr('width', width)
    .attr('height', height);
  
  var parliament = d3.parliament();
  parliament.width(width).innerRadiusCoef(0.4);
  parliament.enter.fromCenter(true).smallToBig(true);
  parliament.exit.toCenter(false).bigToSmall(true);
  
  svg.datum(data).call(parliament);
},

    
getTotalSeats: function(stateId) { 
      var Q = window.dendryUI.dendryEngine.state.qualities;
      var config = this.configs[stateId];
      if (!config) return 0;
      if (config.totalSeatsKey && typeof Q[config.totalSeatsKey] === 'number') {
        return Q[config.totalSeatsKey];
      }
      return config.totalSeats || 0;
    },

    
    getData: function(stateId) {
      if (!this.computedData[stateId]) {
        this.computedData[stateId] = this.buildData(stateId);
      }
      return this.computedData[stateId];
    }
  };
})();
