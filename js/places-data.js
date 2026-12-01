/* Heritage Explorer built-in catalogue.
   Source: supabase/setup.sql seed (coordinates are the seeded values, nothing invented) plus the two
   destinations that previously existed only as static cards (no coordinates). Used as an offline fallback;
   when Supabase is reachable, live rows from public.heritage_places are merged over it by slug. */
window.HE_DATA={
 "logo": "https://lh3.googleusercontent.com/aida/ALJJyrDHaucj9_RG0cZi5ieBPx2eoyTvOXkuxkmIxv48AbW4cp_7LD0mHgectQd-CWyQDPl40EdY3dPX1lRdAd5T0YA-E0C9HDPNaknFzOx2G3WHbvSBVidrJSZI6QknUneVXVOkkQ6R_AcxLp7qxYocGvq2GNRAK-h6fAtKMl3ucVe6MmIRazKJ-Mzw6mgrc3_ZxgXWcJNgchZH-nK8OwoegTMxyzkidlXqqrRjgAZYoXM",
 "states": [
  {
   "slug": "delhi",
   "name": "Delhi",
   "region": "North",
   "ut": true
  },
  {
   "slug": "haryana",
   "name": "Haryana",
   "region": "North",
   "ut": false
  },
  {
   "slug": "himachal-pradesh",
   "name": "Himachal Pradesh",
   "region": "North",
   "ut": false
  },
  {
   "slug": "punjab",
   "name": "Punjab",
   "region": "North",
   "ut": false
  },
  {
   "slug": "uttarakhand",
   "name": "Uttarakhand",
   "region": "North",
   "ut": false
  },
  {
   "slug": "uttar-pradesh",
   "name": "Uttar Pradesh",
   "region": "North",
   "ut": false
  },
  {
   "slug": "rajasthan",
   "name": "Rajasthan",
   "region": "North",
   "ut": false
  },
  {
   "slug": "jammu-and-kashmir",
   "name": "Jammu and Kashmir",
   "region": "North",
   "ut": true
  },
  {
   "slug": "ladakh",
   "name": "Ladakh",
   "region": "North",
   "ut": true
  },
  {
   "slug": "chandigarh",
   "name": "Chandigarh",
   "region": "North",
   "ut": true
  },
  {
   "slug": "madhya-pradesh",
   "name": "Madhya Pradesh",
   "region": "Central",
   "ut": false
  },
  {
   "slug": "chhattisgarh",
   "name": "Chhattisgarh",
   "region": "Central",
   "ut": false
  },
  {
   "slug": "bihar",
   "name": "Bihar",
   "region": "East",
   "ut": false
  },
  {
   "slug": "jharkhand",
   "name": "Jharkhand",
   "region": "East",
   "ut": false
  },
  {
   "slug": "odisha",
   "name": "Odisha",
   "region": "East",
   "ut": false
  },
  {
   "slug": "west-bengal",
   "name": "West Bengal",
   "region": "East",
   "ut": false
  },
  {
   "slug": "assam",
   "name": "Assam",
   "region": "Northeast",
   "ut": false
  },
  {
   "slug": "arunachal-pradesh",
   "name": "Arunachal Pradesh",
   "region": "Northeast",
   "ut": false
  },
  {
   "slug": "manipur",
   "name": "Manipur",
   "region": "Northeast",
   "ut": false
  },
  {
   "slug": "meghalaya",
   "name": "Meghalaya",
   "region": "Northeast",
   "ut": false
  },
  {
   "slug": "mizoram",
   "name": "Mizoram",
   "region": "Northeast",
   "ut": false
  },
  {
   "slug": "nagaland",
   "name": "Nagaland",
   "region": "Northeast",
   "ut": false
  },
  {
   "slug": "sikkim",
   "name": "Sikkim",
   "region": "Northeast",
   "ut": false
  },
  {
   "slug": "tripura",
   "name": "Tripura",
   "region": "Northeast",
   "ut": false
  },
  {
   "slug": "gujarat",
   "name": "Gujarat",
   "region": "West",
   "ut": false
  },
  {
   "slug": "maharashtra",
   "name": "Maharashtra",
   "region": "West",
   "ut": false
  },
  {
   "slug": "goa",
   "name": "Goa",
   "region": "West",
   "ut": false
  },
  {
   "slug": "dadra-and-nagar-haveli-and-daman-and-diu",
   "name": "Dadra and Nagar Haveli and Daman and Diu",
   "region": "West",
   "ut": true
  },
  {
   "slug": "andhra-pradesh",
   "name": "Andhra Pradesh",
   "region": "South",
   "ut": false
  },
  {
   "slug": "karnataka",
   "name": "Karnataka",
   "region": "South",
   "ut": false
  },
  {
   "slug": "kerala",
   "name": "Kerala",
   "region": "South",
   "ut": false
  },
  {
   "slug": "tamil-nadu",
   "name": "Tamil Nadu",
   "region": "South",
   "ut": false
  },
  {
   "slug": "telangana",
   "name": "Telangana",
   "region": "South",
   "ut": false
  },
  {
   "slug": "puducherry",
   "name": "Puducherry",
   "region": "South",
   "ut": true
  },
  {
   "slug": "lakshadweep",
   "name": "Lakshadweep",
   "region": "South",
   "ut": true
  },
  {
   "slug": "andaman-and-nicobar-islands",
   "name": "Andaman and Nicobar Islands",
   "region": "South",
   "ut": true
  }
 ],
 "categories": [
  {
   "slug": "monuments",
   "name": "Historical Monuments"
  },
  {
   "slug": "temples",
   "name": "Temples"
  },
  {
   "slug": "forts-palaces",
   "name": "Forts & Palaces"
  },
  {
   "slug": "caves-rock-art",
   "name": "Caves & Rock Art"
  },
  {
   "slug": "archaeological-sites",
   "name": "Archaeological & Buddhist Sites"
  },
  {
   "slug": "colonial-christian",
   "name": "Colonial & Christian Heritage"
  },
  {
   "slug": "natural-heritage",
   "name": "Natural Heritage"
  }
 ],
 "eras": [
  {
   "slug": "ancient",
   "name": "Prehistoric & Ancient",
   "range": "before 600 CE"
  },
  {
   "slug": "early-medieval",
   "name": "Early Medieval",
   "range": "600–1200 CE"
  },
  {
   "slug": "sultanate",
   "name": "Sultanate & Regional Kingdoms",
   "range": "1200–1526 CE"
  },
  {
   "slug": "mughal",
   "name": "Mughal & Late Medieval",
   "range": "1526–1750 CE"
  },
  {
   "slug": "modern",
   "name": "Colonial & Modern",
   "range": "1750 CE onward"
  }
 ],
 "legacySlugs": {
  "brihadeeswarar-temple": "brihadisvara-temple",
  "konark-sun-temple": "konark-temple",
  "qutub-minar-complex": "qutub-minar",
  "khajuraho-monuments": "khajuraho-temples",
  "stone-chariot-hampi": "hampi"
 },
 "stateImages": {
  "rajasthan": "https://lh3.googleusercontent.com/aida-public/AB6AXuCLohoX_KuVzwTlZ9YcfU0I-w6MzzzUecM6-T1pMPCGiIOgdi9Lz91pfjCWeA3DvwNzTFsGoiF6XPMDz0qEds_LDj4hGB5kXXfuwwF5ARrXhNVZB5Sg1QEweAIllkQxslck5MdSdg3Zei0ntZXgC3Phat1WgaFzAHQ-nMEfz48rvUdzxFOIeMiHjuZY19LeMYoCA3oHyqh0P7Gyq5rCnzPNqZKdCutC09Kp-mrmb-s",
  "tamil-nadu": "https://lh3.googleusercontent.com/aida-public/AB6AXuCitBkm8mZSJLdSCjmi0apcBQBCdQ3z1di_zrKMDWYf22Y0ND_I9FGZ6eoYX0gjkiehk218KTMf2P9t3ZMZtQ134-fFfKK9DI3UHs6HxGppEJQMTRDRCEwQYxpDk7AmNHmdNZPfkf9YU1IeGcEMavj32f9mSDHtmhLuYVL3NV6MEj-sGn_NSlBX2eROZk_TG8mNz5T7Tx7Qz90U2WP8ivnSMEuRLamfqgGlWJT7xGM",
  "uttar-pradesh": "https://lh3.googleusercontent.com/aida-public/AB6AXuBqHP8zy8Lp8ZnkQFGjd0J5GP-jSB9ILlme-CRphbsBhRmO4B99JnWG5o4Wz_6eeDG2HbORexy01Iriwno_goiLvKlssXPn7bRLUC6A1dpgoYv1l_cCnfZjydGzFbM7mgqA4wOdjLuA_F5jTqtMamVyn7M6useVHg8M1n5Sbzju9f0Uzz0RU5EkxzCbzCfE98oH8eCW11CPpkvZ_iFu_pyLQ-7kDVu7BpeEvtsvL7w",
  "maharashtra": "https://lh3.googleusercontent.com/aida-public/AB6AXuDHLdrBIbxyFotjWlJVuigoPxYxuwYfgKKygdPLZa3ylP4ZC7ZPDN_pc32txgqc8wFucucqBuTMjbSmvJGW_wOqNEdRAJufCtvlZJeboAPOUDgtIl3j_a-JtbxDRYGK3lM28dZb5P1_8VHqoE_Busjs5JSiCRCGp8ymylCNPpjN43dxCl6z7iVAZPH9xaEVCjmrkzsBbY_lJ5m7nopCUYR8T9QM6H4jVEuO2t_RImY",
  "madhya-pradesh": "https://lh3.googleusercontent.com/aida-public/AB6AXuBm4T7omVrmfzT0Aa2woJbLU8JEzqEe8Bs5-hSgUxxy3Kn_kREQ3YTjG1cXJTdWAP6pS-1JeE8WaI7avde6evN8oB-8hJx8HuFytnbZhsAdG6FAE5adnXhE-xT-QCEo-AiB7lE3rWgMIFua7DDhHj1NeAYzr2X3hImsMjgxDoFinyM6Uq06ftHHdeTVhm5xoY-0A8xnG1A1IoqItcoBuH1Skyf-Z_nwCkfv8ZTbcUs",
  "gujarat": "https://lh3.googleusercontent.com/aida-public/AB6AXuBBKKAd2hPmWKVEOSi2JClCksFzhgn1FDbbphiDHnFOA74Qf2zfx2AaIJCzZMBWO-Pvu7jetjgWEXTl6QFyFTHxSRKnd472VrFsohhFiMR5UWBsrCfgLJpOKb7jJSFERHMQJe0xE0AgmefCHPgZLDYwG7F7x0GqeL1BhhOJV8_i3FWLFRJ0m0r439fxSeOJNWCyHgK1Oif8-vQBiurQDeLdZtw_OTDcbqHo4QbVcmM",
  "odisha": "https://lh3.googleusercontent.com/aida-public/AB6AXuC2phtdfMYVVD_oIoEEsGyasrp8EpUEmei8h1ldmNZmxQEuQQ7QJ5Zw1bN0SGpahAF8Y8hhKBgQM5JjOQK_NaPBkUY_AuabISJZu_9sW_QfEZPYDcr7zJZvh7PUxcE4zI_qsQafP_i2ja6H1Fcl0ErCql_aSDTZqbOW7sjxaROMM2COO0zkFu9YXQ-EtrEktD1sH26OsD7F2SNK5yXM7DAHYBHKjoWD21RckoXUCTI",
  "telangana": "https://lh3.googleusercontent.com/aida-public/AB6AXuCkK-i80oInYNe7WUpLvZcIFO7pOP9czYM0_GVAlp4hhU4vNUGVenWoA9BuOqfGsJ6iA0SY4lN8azajGkJpX6LmwnVxq34MxrSfCx4P4BLmPEkdBesrVFrZG4woC6sYfc56L3A-t7Htc3Cv0p1iaWM2Wo6TcPakfb0eg4Rq8l192KPHMKLn0YmyI8F-E13ZtVka0ObC331TpxdTRT_UYXGKIneL4zCCmsIGBZJ9B5A",
  "bihar": "https://lh3.googleusercontent.com/aida-public/AB6AXuAova9IrbleCFMFzoPmk8jCnzKKk0SOB9frNQH4qO1Ufixn17jRd1ii368Nm3LcIBsJbY6JjPd5LeCIgNBbJYY_V8LczR76XyXsy_2h8WKW6c-mlvQ-qGPoYsl0yB3qhQPZsNyFzmA97NYmfVKR9hEfEibgGBoUjrONUTZ4SEvpz7N_qAfLyKmHnAwS-1GTWmjOKLsOlBCBjrXsk5lVuSft03HpD53sLUAEA_fu8jY",
  "karnataka": "https://lh3.googleusercontent.com/aida-public/AB6AXuCaZaWCRuQ51oUUHFoQS_MimlyW8Wbk6CItwPFmAoaoP5NGUnWsTGL4e-y6HiNQjapgE8UpumToDk2WAk_WvsEIk4mftUSDxM6Om-Tp8M5-j3SYQsDcVZW83Ve38VCwafv8dNu48CyMk95ApPzkgVb3ebqTqMehetoTp1jOfEDmoCvkcvbu6GOrv1zEihfP7DlrBoVQ9lZNbO_WGghoY__r6B-XPMs-wR2CATtxkC4",
  "delhi": "https://lh3.googleusercontent.com/aida-public/AB6AXuA9mnZKno9FifGmj4VFJrk1kAhPKGZlWXyxnVAQD8fbSv9ZeZKK1nRkkAXJMHh7CsRp2IGNPfaLEwbdjNMWOYGKpJgsPDBl1MtrsxbOjOMtIY20rjDe0Gg8E0L4RRrj41n97VfG6FbwaFvApEmcTnoqsbcXgRbfI13t4qv3ftdZgZJn1-uM8LfgCRd41fPDKlp2c0hz-wzjwXnFkXBlAHOGYPq-RF6yH45ES6_lB6Y",
  "goa": "https://lh3.googleusercontent.com/aida-public/AB6AXuC0w4o60bZdVhVIz1JbQtedTjdu6Ko6qIQZuItC7470cT9CKjYpFeqPBNAJm_DdkS255wHWgRvhaa1EWIwnhb-9-tOGHM4VpoOJy5F51AXyDna5iqCUh8-hOF3A0YQLNL-K5wjui7lrs2WfGjpqd3_3Ln_kpn3stPG453NL8bpwUW84KHucVtSF568j-tLNrmqGRZYUyYaoJ01Lfj2Jbt7yJGQvXympAT9PkL0bd-0",
  "west-bengal": "https://lh3.googleusercontent.com/aida-public/AB6AXuBA-53LqQwcqQw40Mf6xWUMtoyiTd58wrM5RwCIW4s5MqLWe7My8jgJAWzY9isnGzDgK8ly8_nObbY2hgC2XLOJCAGQpuxXkJCDPZ1FdkyUYMYdDV_0k86LW8FaViuyHiiVzTKOuPfu-I8RopK0bWi5SwdEZXip7Dqx-RJul2_yHbfq9Myc5GPHbIfifY_Xbk9W4tVkretImzclS1q5Q-vxR02bYVpVWf3ujnBnrJc",
  "kerala": "https://lh3.googleusercontent.com/aida-public/AB6AXuAvsaslDqnE10LtYhsKMRD4BtmQL1MZ5blQMbbCGphk7AbpxJ0wgLLjUuTBlpuzutoIuBgAKtcVo41VZ4dvSXcWDQl7mRaOx7llu6TOshv1CRBclDQfwbYCs6SvQUef1ogJWf8teYTfpTIyfnpzAOoni9Z9ngr0k87C07pig8YphxQhlGVbN1T6IxQNRJk3sR8P8Qc8N1IyYnUICOflOX3domRSxCGV9uAY-n5i6y4",
  "punjab": "https://lh3.googleusercontent.com/aida-public/AB6AXuBIyvv3_pdnxOzwtUSrbLLYT7Qtj9c-yiuf38jN10_LIPR6ucpUOCfaELQUhJeaErh_vgmwJSamTm7UE0lsdZCEqzcotMgi9Sr3gyNZxGvGCPHPOyvMmf3OO0lBZQPtO90EWPigejL_3Wtoow-LrMBdL_6osWHyoOs9CHlNx6-ocvC7Nw7QRAHANVOodcpA6nhGaE8guzbssaTnrYpnjsNJkUDQcbkBM-OQtQ7E_lM",
  "himachal-pradesh": "https://lh3.googleusercontent.com/aida-public/AB6AXuB-nMuSSJ6Ulk-6f_4-xjzMNKFMvHvJ2W8T-OHrKGsTTaHDMPP_irfW2CyB3vbCoV8ZROys64Wof1mBG3xSYW3Fxl1JUM2TkDOAPjwSuW9IMd531goecM45zDV25PZlzWILMVCh7Be8UAkbNvNajG14KBsXHCcBn4RD3BP2KNxJixmz1eEcYJYZcyaAkpbWfNgVop29_EigZhNSLmSpwl5u1MGY71oNI__7eqBNJ7Q",
  "uttarakhand": "https://lh3.googleusercontent.com/aida-public/AB6AXuBB4gl22foVrjHBvS3xzxrkHzT5SuzDk7nmmi-dd_GZzlpykaxZnHvqxs9lmiS8CXVsXjf_MxmXqixm315YK8RxxC6ob2gSk8udKzXRikVIMdEAUGR6z48WGyWBKKjEoI8nfTXcrfRY4d3JIEoflCTnPUxJHq-s4OM3Nl8V7vrokvdld6OKhKsMmQMZZtBaTY1pvtXrhL_qL8Os5aMEyBmWnspNLiQdvw2qp5U7rQg",
  "assam": "https://lh3.googleusercontent.com/aida-public/AB6AXuBRP20c6MCzBBB-fskrA2FEywsjM0vIKUdGAeVukCUmjlWPOOZeehVEj23i71oNbBYML_jb_Y-kDbWOASqMj03vXa2GbXRRr6zPKlhpVqrRgLuEkTLOfhGFliX9erXJrjBmzmE-rm7TUyCC2lvPqbrtUR8JeBmedymzSsfxlKsH4f57OQ6D3LQ5DgGFqTCaakYfzk5llfA5T61tD-aGPOa2EZ0HKmkp--No6EONBWU",
  "jammu-and-kashmir": "https://lh3.googleusercontent.com/aida-public/AB6AXuCTiCg1K92NrOcu2pl_iPEevHY9pfekCP_5HKJFboNBSoidC_V-pkPJKT_8bKnm3JuY6py5tXQR_GRsK_hbBjXw_I9e2Un4VcWR4A7FFAJe9X3j85a3WFQd8Zem-f0lnB4YsnJP3iQxMvMq5JvKtq_KUdL2SX3cgjxsijUe-RTp_tQVWBrKhkbdQYJ9qTy-HYzMVs_Y3eGGOVZNquIvJMFH6rAeXrufPqQU-Djs6nA",
  "andhra-pradesh": "https://lh3.googleusercontent.com/aida-public/AB6AXuD4OEqghPJ9t3p7krSEo8xYYTos6ETGgbJnmLkJyCarEFF3ImxC2mHDYJZDT-AocUKRAQu7yRkDYCVeSlXvtOzvwbFu4io6nuVtkhSAyVRZVE3u2VE3lBRTZEa0g81x_zoRuI4i9660dwi2hbtncnf2qLgCa9WEVVozb1I4LZKAtP7JJnpJPOBWiKUaev0fKYh4ancqQ-v8WT1GY_cj6p4V0DP4hpZmaN06psLnAWA"
 },
 "places": [
  {
   "id": 1,
   "slug": "taj-mahal",
   "name": "Taj Mahal",
   "state": "uttar-pradesh",
   "category": "monuments",
   "type": "Monument",
   "city": "Agra",
   "lat": 27.1751,
   "lng": 78.0421,
   "unesco": true,
   "unescoYear": 1983,
   "description": "A white-marble mausoleum celebrated for its symmetry, gardens and intricate inlay work.",
   "history": "Commissioned by Mughal emperor Shah Jahan in memory of Mumtaz Mahal; construction began in 1632.",
   "significance": "Completed in the mid-17th century, it is regarded as one of the high points of Mughal architecture and was inscribed as a UNESCO World Heritage Site in 1983.",
   "architecture": "Mughal architecture with Persian and Indo-Islamic influences: a white-marble mausoleum on a raised platform with a central dome, four minarets and a charbagh garden.",
   "cultural": "Widely recognised as a symbol of India and of Mughal artistry, and one of the most visited monuments in the country.",
   "bestTime": "October to March, when days are mild; summers are very hot. Early mornings are the least crowded.",
   "featured": true,
   "eras": [
    "mughal"
   ],
   "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuA9WaArbV277v7FjwGBLdAGAwx2ORcld9CbVE2jKMXL6sY_q68Yqx8fytGkI6v0FBr9cUtb8vVKJ2XjNR_XtHoFO8kkGb-51VeNDrLywxcklLLvbJ5-jPktcT3QR4hqyXblPxsN4veVo2tAEOZYiQlTGMCoYDgPH3rja9PpHXflFvn-ZWz8O014g_y49yvYvJgx-yP_L_aj25cmEsURMu40M1gz0Dg34zVoJsXx34I"
  },
  {
   "id": 2,
   "slug": "agra-fort",
   "name": "Agra Fort",
   "state": "uttar-pradesh",
   "category": "forts-palaces",
   "type": "Fort",
   "city": "Agra",
   "lat": 27.1795,
   "lng": 78.0211,
   "unesco": true,
   "unescoYear": 1983,
   "description": "A vast red sandstone fort overlooking the Yamuna River.",
   "history": "The fort was developed extensively under Akbar from 1565 and later served as a Mughal royal residence.",
   "significance": "A principal residence of the Mughal emperors; its buildings show the shift from Akbar's sandstone fortress to Shah Jahan's refined marble palaces.",
   "architecture": "Mughal military and palace architecture in red sandstone, with later marble pavilions added in the Shah Jahan period.",
   "cultural": "Part of the UNESCO-listed Mughal heritage of Agra, closely linked in story and setting to the Taj Mahal.",
   "bestTime": "October to March, when days are mild; summers are very hot.",
   "featured": false,
   "eras": [
    "mughal"
   ],
   "image": null
  },
  {
   "id": 3,
   "slug": "fatehpur-sikri",
   "name": "Fatehpur Sikri",
   "state": "uttar-pradesh",
   "category": "forts-palaces",
   "type": "Historic City",
   "city": "Fatehpur Sikri",
   "lat": 27.0945,
   "lng": 77.6679,
   "unesco": true,
   "unescoYear": 1986,
   "description": "A remarkably preserved Mughal imperial city with courtyards, gateways and palaces.",
   "history": "Emperor Akbar established the city in the late 16th century.",
   "significance": "Akbar's planned capital, occupied for only a relatively short period in the late 16th century, it preserves the layout of a Mughal imperial city.",
   "architecture": "Mughal architecture in red sandstone that blends Persian and Islamic forms with Gujarati and Rajasthani influences.",
   "cultural": "Home to the Jama Masjid and Buland Darwaza; the Sufi shrine of Salim Chishti within the complex remains an active place of devotion.",
   "bestTime": "October to March, when days are mild; summers are very hot.",
   "featured": false,
   "eras": [
    "mughal"
   ],
   "image": null
  },
  {
   "id": 4,
   "slug": "qutub-minar",
   "name": "Qutub Minar",
   "state": "delhi",
   "category": "monuments",
   "type": "Monument",
   "city": "New Delhi",
   "lat": 28.5245,
   "lng": 77.1855,
   "unesco": true,
   "unescoYear": 1993,
   "description": "A soaring red sandstone minaret surrounded by early Indo-Islamic monuments.",
   "history": "Construction began under Qutb al-Din Aibak around 1199 and continued under successors.",
   "significance": "Associated with the establishment of the Delhi Sultanate, it is among the earliest major Indo-Islamic monuments in India.",
   "architecture": "Early Indo-Islamic architecture: a fluted red sandstone and marble tower with bands of calligraphic inscriptions.",
   "cultural": "The surrounding Qutb complex also includes the Quwwat-ul-Islam mosque and the Iron Pillar of Delhi.",
   "bestTime": "October to March, when days are mild; summers are very hot.",
   "featured": false,
   "eras": [
    "sultanate"
   ],
   "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuCCtjUr04zePrnYjWzryEEQNazG0W44dIjQ6YPQUcsioIKs_M_3tYaaj12g-bewbR_M1jQrbG-_frsWzUIXSE0DMXkBrpkvR-_ScUWa7YdPUXJCydpvCDocnQiysORozHDUqwDskrNro6xXHXYxw6lyx20ggzkHIxtDpvTw-iKU8SjKgjMuj9-nwgFZduPTaN7NwWz72SzcXGidLvuf_jvQxOF_wL6RmGzRQK70TNA"
  },
  {
   "id": 5,
   "slug": "red-fort",
   "name": "Red Fort",
   "state": "delhi",
   "category": "forts-palaces",
   "type": "Fort",
   "city": "Old Delhi",
   "lat": 28.6562,
   "lng": 77.241,
   "unesco": true,
   "unescoYear": 2007,
   "description": "A monumental Mughal fort complex built in red sandstone.",
   "history": "Shah Jahan commissioned the fort when he shifted his capital to Shahjahanabad in 1638.",
   "significance": "Served as the main residence of the Mughal emperors in Shahjahanabad until 1857.",
   "architecture": "Mughal architecture in red sandstone drawing on Persian, Timurid and Indian traditions.",
   "cultural": "The Prime Minister of India hoists the national flag at the Red Fort on Independence Day each year.",
   "bestTime": "October to March, when days are mild; summers are very hot.",
   "featured": true,
   "eras": [
    "mughal"
   ],
   "image": null
  },
  {
   "id": 6,
   "slug": "humayuns-tomb",
   "name": "Humayun's Tomb",
   "state": "delhi",
   "category": "monuments",
   "type": "Tomb",
   "city": "New Delhi",
   "lat": 28.5933,
   "lng": 77.2507,
   "unesco": true,
   "unescoYear": 1993,
   "description": "A garden tomb whose architecture influenced later Mughal monuments.",
   "history": "Built in the 16th century for Mughal emperor Humayun, commissioned by his widow Bega Begum.",
   "significance": "Considered the first garden-tomb on the Indian subcontinent; its design anticipated the Taj Mahal.",
   "architecture": "Mughal garden-tomb architecture in red sandstone with white marble, set within a charbagh layout.",
   "cultural": "A landmark of Persian-influenced Mughal funerary architecture and an important example of garden-tomb conservation in Delhi.",
   "bestTime": "October to March, when days are mild; summers are very hot.",
   "featured": false,
   "eras": [
    "mughal"
   ],
   "image": null
  },
  {
   "id": 7,
   "slug": "hampi",
   "name": "Hampi",
   "state": "karnataka",
   "category": "archaeological-sites",
   "type": "Ancient City",
   "city": "Vijayanagara",
   "lat": 15.335,
   "lng": 76.46,
   "unesco": true,
   "unescoYear": 1986,
   "description": "An extraordinary landscape of temple complexes, market streets and monumental ruins.",
   "history": "Hampi was the capital of the Vijayanagara Empire, flourishing especially from the 14th to 16th centuries.",
   "significance": "Capital of the Vijayanagara Empire and one of the largest cities of its time; it was sacked in 1565 after the Battle of Talikota.",
   "architecture": "Vijayanagara architecture: Dravidian temple styles alongside civic structures influenced by Indo-Islamic forms, set in a boulder-strewn landscape.",
   "cultural": "The Virupaksha Temple is still an active place of worship, so Hampi is both a ruin and a living pilgrimage site.",
   "bestTime": "October to February, when temperatures are comfortable for walking the ruins.",
   "featured": true,
   "eras": [
    "sultanate"
   ],
   "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuApt0ur7X6pgJby1-wDhlrWl6T4Jgw3cfKnpnm7_VC6f-BO-FoZGF1OniNLstztTCpLGTdg2Vkd5QAh5JB7FoadZ76JO1q7Om63_0u64x_xDD4EdatdJyNQ8v-sg1WIdzv6xvLgBzgSmR4S9_l_voEJuRTtiYfdrsy3uZZLFG-7o4i0OQK-VAsyOe0KtEMN8thcx8KtAeEHgEDeswRgyqCXcr0aJrutayENSTPHGQ4"
  },
  {
   "id": 8,
   "slug": "pattadakal",
   "name": "Pattadakal",
   "state": "karnataka",
   "category": "temples",
   "type": "Temple Complex",
   "city": "Bagalkot",
   "lat": 15.9489,
   "lng": 75.8163,
   "unesco": true,
   "unescoYear": 1987,
   "description": "A group of early Chalukyan temples blending northern and southern architectural styles.",
   "history": "The complex developed under the Chalukya dynasty during the 7th and 8th centuries.",
   "significance": "A ceremonial centre of the Chalukya dynasty where architects experimented with temple forms that influenced later builders.",
   "architecture": "Early Chalukyan temple architecture combining northern (Nagara) and southern (Dravidian) styles.",
   "cultural": "Pattadakal, with nearby Badami and Aihole, is central to the story of early temple architecture in the Deccan.",
   "bestTime": "November to February, when the weather is cooler and drier.",
   "featured": false,
   "eras": [
    "early-medieval"
   ],
   "image": null
  },
  {
   "id": 9,
   "slug": "mysore-palace",
   "name": "Mysore Palace",
   "state": "karnataka",
   "category": "forts-palaces",
   "type": "Palace",
   "city": "Mysuru",
   "lat": 12.3052,
   "lng": 76.6552,
   "unesco": false,
   "unescoYear": null,
   "description": "An ornate royal palace known for domes, arches and richly decorated interiors.",
   "history": "The present palace was completed in 1912 for the Wadiyar dynasty.",
   "significance": "Seat of the Wadiyar dynasty; the present building replaced an earlier palace damaged by fire in 1897.",
   "architecture": "Indo-Saracenic architecture combining Hindu, Islamic, Rajput and Gothic elements.",
   "cultural": "The palace is the focus of Mysuru's Dasara celebrations, one of Karnataka's best-known festivals.",
   "bestTime": "October to March; Dasara (usually September–October) is the festive peak.",
   "featured": true,
   "eras": [
    "modern"
   ],
   "image": null
  },
  {
   "id": 10,
   "slug": "belur-temple",
   "name": "Belur Chennakeshava Temple",
   "state": "karnataka",
   "category": "temples",
   "type": "Temple",
   "city": "Belur",
   "lat": 13.1631,
   "lng": 75.8623,
   "unesco": true,
   "unescoYear": 2023,
   "description": "A Hoysala masterpiece famous for detailed stone carvings and sculptural friezes.",
   "history": "Construction began in 1117 under Hoysala king Vishnuvardhana.",
   "significance": "A flagship temple of the Hoysala dynasty; with Halebidu it is among the finest examples of Hoysala art.",
   "architecture": "Hoysala architecture: a star-shaped platform, soapstone carving and densely sculpted friezes and bracket figures.",
   "cultural": "Still an active Vaishnava temple. In 2023 UNESCO inscribed the Sacred Ensembles of the Hoysalas, which includes Belur.",
   "bestTime": "November to February, when the weather is cooler and drier.",
   "featured": false,
   "eras": [
    "early-medieval"
   ],
   "image": null
  },
  {
   "id": 11,
   "slug": "mahabalipuram-shore-temple",
   "name": "Mahabalipuram Shore Temple",
   "state": "tamil-nadu",
   "category": "temples",
   "type": "Temple",
   "city": "Mamallapuram",
   "lat": 12.6169,
   "lng": 80.1927,
   "unesco": true,
   "unescoYear": 1984,
   "description": "A granite temple complex beside the Bay of Bengal, famed for Pallava-era design.",
   "history": "Built in the 7th–8th centuries during the reign of the Pallava dynasty.",
   "significance": "One of the oldest structural stone temples of South India, part of the Pallava port town of Mamallapuram.",
   "architecture": "Pallava Dravidian architecture: a structural granite temple (not rock-cut) with twin shrines facing the sea.",
   "cultural": "Part of the UNESCO-listed Group of Monuments at Mahabalipuram, famous for its rock-cut reliefs and rathas.",
   "bestTime": "November to February, when the weather is cooler and drier.",
   "featured": false,
   "eras": [
    "early-medieval"
   ],
   "image": null
  },
  {
   "id": 12,
   "slug": "brihadisvara-temple",
   "name": "Brihadisvara Temple",
   "state": "tamil-nadu",
   "category": "temples",
   "type": "Temple",
   "city": "Thanjavur",
   "lat": 10.7828,
   "lng": 79.1318,
   "unesco": true,
   "unescoYear": 1987,
   "description": "A monumental Chola temple crowned by a towering vimana.",
   "history": "Commissioned by Rajaraja Chola I and consecrated in 1010 CE.",
   "significance": "Built at the height of Chola power as a royal temple, expressing the imperial ambitions of Rajaraja I.",
   "architecture": "Chola Dravidian architecture in granite, centred on a towering pyramidal vimana above the sanctum.",
   "cultural": "Part of the 'Great Living Chola Temples' UNESCO listing; it remains an active temple.",
   "bestTime": "November to February, when the weather is cooler and drier.",
   "featured": true,
   "eras": [
    "early-medieval"
   ],
   "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuAML6JTg6m4xyjl7R3YQCexe3JhBVqcwzlIXs9fH4Am0CTNYeo3yNIKsTIq2ogwAeq08YPQTOB2TkOlCG7iTyXGtHOPvyl0TIf9qe5B1SUf3o55Z63t1-I0Cv_IN2apTeohbw2d5l1oMtu8UQSJtmbrqhWewZU_apfGyXExmXs9ahMjoXipVulVes8ZtQt1XnKwHaAy5BrzrAKR0v-euv4DgqsYj31DMVjhQebvS5I"
  },
  {
   "id": 13,
   "slug": "meenakshi-temple",
   "name": "Meenakshi Amman Temple",
   "state": "tamil-nadu",
   "category": "temples",
   "type": "Temple",
   "city": "Madurai",
   "lat": 9.9195,
   "lng": 78.1193,
   "unesco": false,
   "unescoYear": null,
   "description": "A celebrated temple complex with colourful gopurams and sculptural halls.",
   "history": "The site has ancient roots and received major expansions under the Nayak rulers.",
   "significance": "The present complex largely reflects Madurai Nayak patronage on much older foundations.",
   "architecture": "Dravidian temple architecture with tall, colourfully painted gopurams and pillared halls.",
   "cultural": "Dedicated to Meenakshi and Sundareswarar; central to Madurai's annual Chithirai festival and the celebration of their divine wedding.",
   "bestTime": "October to March; the Chithirai festival falls in April–May.",
   "featured": false,
   "eras": [
    "mughal"
   ],
   "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuD5Fr_d8tNOImgwT0c5H8p938MKK7OiJhCwY7TghdINK666lYJ-C2bFGqnZTYfEz5eXxIM7PWbtR8pn0ZcvIu420obY1Eufc6PFNVeNHsX7ApY5WMULXrKLPLJZ8I07e0HVUajQRQf3mTO_EkXgbcZNVK2Hz6uZH8sW-PGDdOmhYGjuhQOYms4xqzGxrf__jPYH6s08uTp3HXCjJR8-CgmZep1N1A5U26WtG_zyyYc"
  },
  {
   "id": 14,
   "slug": "gangaikonda-cholapuram",
   "name": "Gangaikonda Cholapuram",
   "state": "tamil-nadu",
   "category": "temples",
   "type": "Temple",
   "city": "Ariyalur",
   "lat": 11.2,
   "lng": 79.45,
   "unesco": true,
   "unescoYear": 2004,
   "description": "A Chola temple renowned for its elegant stone architecture and sculpture.",
   "history": "Built by Rajendra Chola I in the 11th century to commemorate his northern campaigns.",
   "significance": "Rajendra I founded Gangaikonda Cholapuram as his capital after his northern campaign, with this temple at its centre.",
   "architecture": "Chola Dravidian architecture with a pyramidal vimana and elegant sculptural programme.",
   "cultural": "Added in 2004 to the 'Great Living Chola Temples' UNESCO listing.",
   "bestTime": "November to February, when the weather is cooler and drier.",
   "featured": false,
   "eras": [
    "early-medieval"
   ],
   "image": null
  },
  {
   "id": 15,
   "slug": "konark-temple",
   "name": "Konark Sun Temple",
   "state": "odisha",
   "category": "temples",
   "type": "Temple",
   "city": "Konark",
   "lat": 19.8876,
   "lng": 86.0945,
   "unesco": true,
   "unescoYear": 1984,
   "description": "A monumental stone temple conceived as the celestial chariot of the Sun God.",
   "history": "Built in the 13th century under Eastern Ganga king Narasimhadeva I.",
   "significance": "A masterpiece of Kalinga architecture; the main sanctum tower has collapsed, but the assembly hall and carved platform survive.",
   "architecture": "Kalinga (Odisha) temple architecture, designed as a colossal chariot with carved stone wheels and horses.",
   "cultural": "Inscribed by UNESCO in 1984; its wheel motif appears on Indian currency and in national imagery.",
   "bestTime": "October to February; early December hosts a well-known dance festival (check dates).",
   "featured": true,
   "eras": [
    "sultanate"
   ],
   "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuAPMAPlEaaKTUHu-80V4yLqlms7JnKXpSHS_a4L47fCuyT98vDBR6OEj0kKNiMRIDTdefD-HgsXuCiFWJl54Gkqj9tEswZbWk5TlXiu__TlzsXowB-aZd3qzo_h86SOqVDEDvl9ihuMZ1nqac-hJqVx5UyKGkw2PaoErL9FEsO0dMrDVC4DMG4hAPMHVn_CqZaPOPwzBSEAdXmpvL1W8M-agXyyPwxOwaLGOv-Kk2E"
  },
  {
   "id": 16,
   "slug": "udayagiri-khandagiri-caves",
   "name": "Udayagiri and Khandagiri Caves",
   "state": "odisha",
   "category": "caves-rock-art",
   "type": "Caves",
   "city": "Bhubaneswar",
   "lat": 20.2617,
   "lng": 85.785,
   "unesco": false,
   "unescoYear": null,
   "description": "Ancient rock-cut caves with inscriptions and sculptural details.",
   "history": "Many caves were excavated around the 1st century BCE for Jain ascetics.",
   "significance": "Cut into twin hills near Bhubaneswar; Udayagiri's Hathigumpha inscription is associated with King Kharavela of Kalinga.",
   "architecture": "Rock-cut cave architecture with carved cells, pillared verandas and relief sculpture.",
   "cultural": "An important early Jain monastic site in eastern India.",
   "bestTime": "October to March.",
   "featured": false,
   "eras": [
    "ancient"
   ],
   "image": null
  },
  {
   "id": 17,
   "slug": "ajanta-caves",
   "name": "Ajanta Caves",
   "state": "maharashtra",
   "category": "caves-rock-art",
   "type": "Caves",
   "city": "Chhatrapati Sambhajinagar district",
   "lat": 20.5519,
   "lng": 75.7033,
   "unesco": true,
   "unescoYear": 1983,
   "description": "Buddhist rock-cut caves famous for murals, sculptures and monastic spaces.",
   "history": "Created in phases from around the 2nd century BCE to the 6th century CE.",
   "significance": "Rediscovered in 1819, the caves preserve some of the finest surviving ancient Indian wall paintings.",
   "architecture": "Rock-cut Buddhist caves with prayer halls (chaityas) and monasteries (viharas), carved into a horseshoe-shaped gorge.",
   "cultural": "Inscribed by UNESCO in 1983; the paintings depict Jataka stories and the life of the Buddha.",
   "bestTime": "October to March; the surrounding landscape is greenest just after the monsoon.",
   "featured": true,
   "eras": [
    "ancient"
   ],
   "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuBoeflHdvhqlX8zQHJVTX1JrcDNJwIczuFRwl5UFHdaGjtG5KeN11mc8z1YJnElU5Fa-h3ZmmkMgl8tkg08ZVBa38pTt1jxCN-GTDRWZV96zKQ_PEWmfrpBPUpt52rUJvksnjvng9URhgoIga9NBuHl_Mo46PArDSSpleEZxRfddbG6IfaqaMbJ4yB7BqlZjfdLFrQ0bGi-F_K0d9UDcXydCxwWxn0bcVFAJcZ_7MQ"
  },
  {
   "id": 18,
   "slug": "ellora-caves",
   "name": "Ellora Caves",
   "state": "maharashtra",
   "category": "caves-rock-art",
   "type": "Caves",
   "city": "Chhatrapati Sambhajinagar district",
   "lat": 20.0268,
   "lng": 75.179,
   "unesco": true,
   "unescoYear": 1983,
   "description": "A remarkable series of Buddhist, Hindu and Jain cave monuments.",
   "history": "The caves were excavated mainly between the 6th and 10th centuries CE.",
   "significance": "Shows religious coexistence, with monuments of three faiths side by side along one escarpment.",
   "architecture": "Rock-cut architecture across Buddhist, Hindu and Jain traditions; Cave 16 (Kailasa Temple) is carved downward from a single rock mass.",
   "cultural": "Inscribed by UNESCO in 1983; the Kailasa Temple is a landmark of rock-cut engineering.",
   "bestTime": "October to March; monsoon (July–September) brings waterfalls and green hills.",
   "featured": true,
   "eras": [
    "early-medieval"
   ],
   "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuBgAfJoaMEBqZfHC-DTc8BsNwvkI1Tl2KTbbnvOKj68vC6QLB7719ngvfHrSYwyI8Q2YjyL6HIhQQb-W_hgeeNuTHmz0m7zzezKYV9JKZpueMBcRoRMBVXXiK9eqdpKGCPiNQbT8pdS_F7u69WF98689wgtUiVcAN07fra-oehQvNceraqNdI7Wbk15ckj4_NKNNEL1XZ2yOZOk9VZ2V5OqJ2gyeZg75UqeYkctWDA"
  },
  {
   "id": 19,
   "slug": "elephanta-caves",
   "name": "Elephanta Caves",
   "state": "maharashtra",
   "category": "caves-rock-art",
   "type": "Caves",
   "city": "Mumbai Harbour",
   "lat": 18.9633,
   "lng": 72.9315,
   "unesco": true,
   "unescoYear": 1987,
   "description": "Island cave temples featuring monumental rock-cut sculpture of Shiva.",
   "history": "The major cave complex dates broadly to the 5th–6th centuries CE.",
   "significance": "On Gharapuri island in Mumbai harbour, reached by boat from the city.",
   "architecture": "Rock-cut cave temples with monumental Shaiva sculpture, including the Sadashiva (Trimurti) figure.",
   "cultural": "UNESCO-listed in 1987 for its sculptural masterpieces dedicated to Shiva.",
   "bestTime": "October to March; boat services are affected during the monsoon.",
   "featured": false,
   "eras": [
    "ancient"
   ],
   "image": null
  },
  {
   "id": 20,
   "slug": "csmt-mumbai",
   "name": "Chhatrapati Shivaji Maharaj Terminus",
   "state": "maharashtra",
   "category": "colonial-christian",
   "type": "Architecture",
   "city": "Mumbai",
   "lat": 18.9398,
   "lng": 72.8355,
   "unesco": true,
   "unescoYear": 2004,
   "description": "A landmark railway terminus combining Victorian Gothic and Indian architectural influences.",
   "history": "Designed by F. W. Stevens and opened in 1887.",
   "significance": "Opened in 1887 as Victoria Terminus; an outstanding example of the global exchange of architectural ideas in the 19th century.",
   "architecture": "Victorian Gothic Revival blended with Indian palace architecture and Mughal-inspired motifs.",
   "cultural": "Still a busy working railway station, and a defining icon of Mumbai's skyline.",
   "bestTime": "November to February for pleasant weather; the building is best seen in daylight and at dusk.",
   "featured": false,
   "eras": [
    "modern"
   ],
   "image": null
  },
  {
   "id": 21,
   "slug": "amer-fort",
   "name": "Amer Fort",
   "state": "rajasthan",
   "category": "forts-palaces",
   "type": "Fort",
   "city": "Jaipur",
   "lat": 26.9855,
   "lng": 75.8513,
   "unesco": true,
   "unescoYear": 2013,
   "description": "A hilltop fort-palace with courtyards, mirror work and grand gateways.",
   "history": "Its major construction began under Raja Man Singh I in the late 16th century.",
   "significance": "The former capital of the Kachwaha rulers before Jaipur was founded in 1727.",
   "architecture": "Rajput architecture with Mughal influence: sandstone and marble courtyards, gateways and mirror-work halls.",
   "cultural": "Amer is one of the six forts of the UNESCO-listed 'Hill Forts of Rajasthan' (2013).",
   "bestTime": "October to March, when days are mild; summers are very hot.",
   "featured": true,
   "eras": [
    "mughal"
   ],
   "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuA732xU-HLlhJgvtYkWK_kYUosxM5s99xVXGDFSdnd11TsnvlXSFYgAVtO5M9E6RtRG8rR4Dp7WtxD4DBmipplB_jKMPZPZIuXKmWwymKJLqQtdjnwJ0Jei_agioorYL9uYokdwgv1g_oh72yFuuFUJUQ5QmoY8jWswKSGWUUIIcfIIR0hAy5dxIO2rb0iNi8hsoal_z5NsyhUwAWkUtMZIdAYVAZprCGjVbkTjwp8"
  },
  {
   "id": 22,
   "slug": "jaisalmer-fort",
   "name": "Jaisalmer Fort",
   "state": "rajasthan",
   "category": "forts-palaces",
   "type": "Fort",
   "city": "Jaisalmer",
   "lat": 26.9124,
   "lng": 70.9126,
   "unesco": true,
   "unescoYear": 2013,
   "description": "A living golden sandstone fort rising above the Thar Desert.",
   "history": "Founded in 1156 by Rawal Jaisal; homes and businesses remain within its walls.",
   "significance": "Founded in 1156 as a stronghold on desert trade routes; one of the few 'living forts' where residents still live inside.",
   "architecture": "Rajput military architecture in golden-yellow sandstone with bastions and narrow lanes inside.",
   "cultural": "Part of the 'Hill Forts of Rajasthan' UNESCO listing (2013).",
   "bestTime": "October to March; summers in the Thar Desert are extremely hot.",
   "featured": false,
   "eras": [
    "early-medieval"
   ],
   "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuBbACjaCXefXmh3_lK5kZJnNVFL5Km1fHtppcUiC6Rh8Xj-wnhOeA2Dgv1ug78v1CiYixr-cPfUGzahD1RorsouujswKNP9VeLRNG2Oxe1xdrwIsTTdCsru5QLkMm2gp8vyd9xO6v3kKjVktt2SVuecP_tyfCYkdQi4wPwJKJzbexcE4q5Y3JjmkEO6G25VDn9EFM7-Fo9lJ_wa5Hn7cTVRi91vYEUgubajL8gIgtc"
  },
  {
   "id": 23,
   "slug": "chittorgarh-fort",
   "name": "Chittorgarh Fort",
   "state": "rajasthan",
   "category": "forts-palaces",
   "type": "Fort",
   "city": "Chittorgarh",
   "lat": 24.8887,
   "lng": 74.6269,
   "unesco": true,
   "unescoYear": 2013,
   "description": "A vast hill fort associated with Mewar history, palaces and commemorative towers.",
   "history": "The fort developed over centuries as a major stronghold of the Mewar kingdom.",
   "significance": "One of the largest forts in India and the historic centre of Mewar; it figures in the sieges of 1303, 1535 and 1568.",
   "architecture": "Rajput hill-fort architecture with palaces, temples and commemorative towers (Vijay Stambha and Kirti Stambha).",
   "cultural": "Part of the 'Hill Forts of Rajasthan' UNESCO listing (2013); central to Rajput history and folklore.",
   "bestTime": "October to March, when days are mild; summers are very hot.",
   "featured": false,
   "eras": [
    "early-medieval",
    "sultanate",
    "mughal"
   ],
   "image": null
  },
  {
   "id": 24,
   "slug": "rani-ki-vav",
   "name": "Rani ki Vav",
   "state": "gujarat",
   "category": "monuments",
   "type": "Stepwell",
   "city": "Patan",
   "lat": 23.8589,
   "lng": 72.1019,
   "unesco": true,
   "unescoYear": 2014,
   "description": "An intricately sculpted stepwell designed as an inverted temple.",
   "history": "Built in the 11th century by Queen Udayamati in memory of King Bhima I.",
   "significance": "A leading example of the stepwell tradition of Gujarat, built in the 11th century.",
   "architecture": "Maru-Gurjara architecture: a stepwell laid out like an inverted temple, with seven levels of stairs and hundreds of sculptures.",
   "cultural": "Inscribed by UNESCO in 2014, it also appears on the Indian ₹100 banknote.",
   "bestTime": "October to March.",
   "featured": false,
   "eras": [
    "early-medieval"
   ],
   "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuCxnQW9CvzP8iRCGvQJD7YYJx_uUBO-8C6m0MXKhrSFyLCth-SHPbsXSf_5GjgX8iJhVLiK0GU9zjviiNTDLPMe_zxsArnQaLCUXo3Of3MKn_snCoMmp1lA2fSZnvpNcFXci8Nvq1FiBRw9f6brhE9O3pWM-TaDV4k4wrksAnWk4Pv-fFRopOIAVESXrIzaZkkmacB6UizdMO0mghdfxRcMO69Kk3JaxHw3Js0beWU"
  },
  {
   "id": 25,
   "slug": "dholavira",
   "name": "Dholavira",
   "state": "gujarat",
   "category": "archaeological-sites",
   "type": "Archaeological Site",
   "city": "Kutch",
   "lat": 23.8878,
   "lng": 70.218,
   "unesco": true,
   "unescoYear": 2021,
   "description": "A major Indus Valley city with sophisticated water management and urban planning.",
   "history": "The Harappan settlement flourished during the 3rd and 2nd millennia BCE.",
   "significance": "One of the largest known Harappan cities in India, notable for its water-conservation system in an arid landscape.",
   "architecture": "Harappan urban planning in stone, with a citadel, middle and lower towns and an elaborate system of reservoirs.",
   "cultural": "Inscribed by UNESCO in 2021 as 'Dholavira: a Harappan City'.",
   "bestTime": "November to February.",
   "featured": false,
   "eras": [
    "ancient"
   ],
   "image": null
  },
  {
   "id": 26,
   "slug": "sanchi-stupa",
   "name": "Sanchi Stupa",
   "state": "madhya-pradesh",
   "category": "archaeological-sites",
   "type": "Buddhist Site",
   "city": "Sanchi",
   "lat": 23.4793,
   "lng": 77.7397,
   "unesco": true,
   "unescoYear": 1989,
   "description": "A celebrated Buddhist monument with carved gateways and a hemispherical dome.",
   "history": "The earliest core was commissioned by Emperor Ashoka in the 3rd century BCE.",
   "significance": "One of the oldest stone structures in India; the Great Stupa is associated with the Mauryan emperor Ashoka.",
   "architecture": "Early Buddhist architecture: a hemispherical stupa with four carved gateways (toranas).",
   "cultural": "UNESCO-listed in 1989; the gateway carvings depict Jataka tales and episodes from the Buddha's life.",
   "bestTime": "October to March.",
   "featured": false,
   "eras": [
    "ancient"
   ],
   "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuBm4T7omVrmfzT0Aa2woJbLU8JEzqEe8Bs5-hSgUxxy3Kn_kREQ3YTjG1cXJTdWAP6pS-1JeE8WaI7avde6evN8oB-8hJx8HuFytnbZhsAdG6FAE5adnXhE-xT-QCEo-AiB7lE3rWgMIFua7DDhHj1NeAYzr2X3hImsMjgxDoFinyM6Uq06ftHHdeTVhm5xoY-0A8xnG1A1IoqItcoBuH1Skyf-Z_nwCkfv8ZTbcUs"
  },
  {
   "id": 27,
   "slug": "khajuraho-temples",
   "name": "Khajuraho Group of Monuments",
   "state": "madhya-pradesh",
   "category": "temples",
   "type": "Temple Complex",
   "city": "Khajuraho",
   "lat": 24.8318,
   "lng": 79.9199,
   "unesco": true,
   "unescoYear": 1986,
   "description": "A group of temples renowned for elaborate sculpture and Nagara architecture.",
   "history": "Most surviving temples were built by Chandela rulers between the 10th and 12th centuries.",
   "significance": "Built by the Chandela dynasty; only a portion of an originally much larger group of temples survives.",
   "architecture": "Nagara-style temples with soaring spired sanctums, set on high platforms and covered in sculpture.",
   "cultural": "UNESCO-listed in 1986; the sculpture covers many aspects of medieval life, art and devotion.",
   "bestTime": "October to March; the annual Khajuraho Dance Festival is usually held in February (check dates).",
   "featured": true,
   "eras": [
    "early-medieval"
   ],
   "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuCUnFpt-bea0B23GNwQHCACnHCXafaYWtMOqEC5gM0QPN7KaS8FVuLPZgtusjXFjHJmh4NG3AcsR6MDaKJsP6Xl6pOelDAat0JvorEIJKEmyZUZt8R_yN1ZgBkQo9Eak7gAjqX3IjtEQH47a1NvG-5m9tQU5TNvuB5ooTJfbg4nkYKIeA-5slwq_zzoZYaEUK7Pq108D67QcXB-OhbvylROLbA-HgKbiPYDmgXMu9U"
  },
  {
   "id": 28,
   "slug": "bhimbetka-rock-shelters",
   "name": "Bhimbetka Rock Shelters",
   "state": "madhya-pradesh",
   "category": "caves-rock-art",
   "type": "Rock Shelters",
   "city": "Raisen district",
   "lat": 22.9372,
   "lng": 77.6127,
   "unesco": true,
   "unescoYear": 2003,
   "description": "Rock shelters containing paintings that record long periods of human activity.",
   "history": "The paintings and archaeological evidence span prehistoric and later periods.",
   "significance": "Documents long human occupation, from the Mesolithic period through later historical eras.",
   "architecture": "Natural sandstone rock shelters decorated with prehistoric and later paintings.",
   "cultural": "UNESCO-listed in 2003; among the richest rock-art sites in the subcontinent.",
   "bestTime": "October to March.",
   "featured": false,
   "eras": [
    "ancient"
   ],
   "image": null
  },
  {
   "id": 29,
   "slug": "nalanda-ruins",
   "name": "Nalanda Mahavihara",
   "state": "bihar",
   "category": "archaeological-sites",
   "type": "Archaeological Site",
   "city": "Nalanda",
   "lat": 25.1357,
   "lng": 85.4446,
   "unesco": true,
   "unescoYear": 2016,
   "description": "The remains of a major ancient centre of Buddhist learning.",
   "history": "Nalanda flourished as a monastic and scholarly institution from the 5th century CE.",
   "significance": "One of the world's earliest residential universities, attracting scholars from across Asia; it declined in the late 12th century.",
   "architecture": "Ruins of red-brick monasteries (viharas), stupas and shrines laid out in a planned monastic campus.",
   "cultural": "UNESCO-listed in 2016 as the Archaeological Site of Nalanda Mahavihara.",
   "bestTime": "October to March.",
   "featured": false,
   "eras": [
    "ancient"
   ],
   "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuAjJ5Nzcjvh0wQ7sVqrU-BAHeLt7QgRcclF0YIhpjkGV0IjhZLo8EAtrFkNfpaoGDxLqFcJxmETzjufIRVNrcMk-lZ9r9uBeS5kBcavCXTsKcMTxeYXRtd4KMfmCPT0PTvsAJW9DzipN0ycSsOxSUcB7_b4bbiGeGo8-nv2gc71sCcHoFBQ9EgKctxUj2wzc7eAod0vonUq1pqOmwK0Q4j1BM3mEksDshD7tLjKPog"
  },
  {
   "id": 30,
   "slug": "mahabodhi-temple",
   "name": "Mahabodhi Temple",
   "state": "bihar",
   "category": "archaeological-sites",
   "type": "Buddhist Site",
   "city": "Bodh Gaya",
   "lat": 24.6959,
   "lng": 84.9913,
   "unesco": true,
   "unescoYear": 2002,
   "description": "A major Buddhist pilgrimage site marking the place associated with Buddha’s enlightenment.",
   "history": "The temple complex developed over many centuries; Ashoka is associated with an early shrine.",
   "significance": "Marks the place traditionally associated with the Buddha's enlightenment beneath the Bodhi tree.",
   "architecture": "Early brick temple architecture, with a tall pyramidal tower and four smaller corner towers.",
   "cultural": "UNESCO-listed in 2002; one of the most important Buddhist pilgrimage sites in the world.",
   "bestTime": "October to March; pilgrims often visit during the winter months.",
   "featured": false,
   "eras": [
    "ancient"
   ],
   "image": null
  },
  {
   "id": 31,
   "slug": "victoria-memorial",
   "name": "Victoria Memorial",
   "state": "west-bengal",
   "category": "colonial-christian",
   "type": "Memorial",
   "city": "Kolkata",
   "lat": 22.5448,
   "lng": 88.3426,
   "unesco": false,
   "unescoYear": null,
   "description": "A marble memorial and museum set within formal gardens in central Kolkata.",
   "history": "Built between 1906 and 1921 in memory of Queen Victoria.",
   "significance": "Planned after Queen Victoria's death in 1901 and opened to the public in 1921; now a museum.",
   "architecture": "Indo-Saracenic architecture with Mughal and Venetian elements, built in white Makrana marble.",
   "cultural": "Surrounded by formal gardens, it is a landmark of Kolkata and houses collections on the city's history.",
   "bestTime": "November to February.",
   "featured": false,
   "eras": [
    "modern"
   ],
   "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuD8v4TvR5Oxyk8IzoGxAFRQdYopYap2S5k4avP_Jdpc2--HztwG49CtLrSd6egVsZOmScwkZnvT7P2Bdx7Azg5399McnIMoVCvZrnzEKevO671pqn1YIAgiZxS859JLtPeYIpknLxBxK13QpiJbrWYxHPliikCM216Y5JDjU4sU29JsmyK2GC3nqyU2Yo0XIA4qzzz4d_v_WBalehhjkrlBSc9zcOQfZpJS3nCFvxw"
  },
  {
   "id": 32,
   "slug": "charminar",
   "name": "Charminar",
   "state": "telangana",
   "category": "monuments",
   "type": "Monument",
   "city": "Hyderabad",
   "lat": 17.3616,
   "lng": 78.4747,
   "unesco": false,
   "unescoYear": null,
   "description": "Hyderabad’s iconic four-minaret monument at the heart of the old city.",
   "history": "Built in 1591 by Muhammad Quli Qutb Shah.",
   "significance": "Built in 1591 and closely linked to the founding of Hyderabad by Muhammad Quli Qutb Shah.",
   "architecture": "Indo-Islamic architecture with Persian influences: four arches and four minarets built in granite and lime mortar.",
   "cultural": "An enduring emblem of Hyderabad, surrounded by the historic markets of the old city.",
   "bestTime": "November to February.",
   "featured": false,
   "eras": [
    "mughal"
   ],
   "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuCkK-i80oInYNe7WUpLvZcIFO7pOP9czYM0_GVAlp4hhU4vNUGVenWoA9BuOqfGsJ6iA0SY4lN8azajGkJpX6LmwnVxq34MxrSfCx4P4BLmPEkdBesrVFrZG4woC6sYfc56L3A-t7Htc3Cv0p1iaWM2Wo6TcPakfb0eg4Rq8l192KPHMKLn0YmyI8F-E13ZtVka0ObC331TpxdTRT_UYXGKIneL4zCCmsIGBZJ9B5A"
  },
  {
   "id": 33,
   "slug": "golconda-fort",
   "name": "Golconda Fort",
   "state": "telangana",
   "category": "forts-palaces",
   "type": "Fort",
   "city": "Hyderabad",
   "lat": 17.3833,
   "lng": 78.4011,
   "unesco": false,
   "unescoYear": null,
   "description": "A hilltop fort known for massive gateways, acoustic design and panoramic views.",
   "history": "The fort was developed by the Qutb Shahi rulers and earlier dynasties.",
   "significance": "Capital of the Qutb Shahi kingdom and the centre of a region famous for its diamonds.",
   "architecture": "Qutb Shahi military architecture in granite, with massive walls, gateways and pavilions on a hilltop.",
   "cultural": "Known for its acoustic design at the entrance gateway and for the evening sound-and-light show.",
   "bestTime": "November to February.",
   "featured": false,
   "eras": [
    "early-medieval",
    "sultanate",
    "mughal"
   ],
   "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuBNt5wlrHrROMgfp_h2BwFuVXRpw9RCkZAHxMr5jIBHBOMh8sKljkNKM4MrNGmqTwGGfnMI_XSp3nHyzkDVv94oUQY8LSbWnPrwQzk2i0OnFBHxGrtTSnx39if9Yq2IyJPdOxsk2rz1YtmpqKJ9gdONjn0-vR3sls7EQJJfkiZWSumH6iogHvmxxY9QEEKnNCWs-6IG4R92VaFmZ0_6gXJRM-Id-RneMpZP94vGMik"
  },
  {
   "id": 34,
   "slug": "ramappa-temple",
   "name": "Ramappa Temple",
   "state": "telangana",
   "category": "temples",
   "type": "Temple",
   "city": "Palampet",
   "lat": 18.2594,
   "lng": 79.943,
   "unesco": true,
   "unescoYear": 2021,
   "description": "A Kakatiya temple celebrated for sculptural detail and distinctive construction.",
   "history": "Built in 1213 during the reign of Kakatiya ruler Ganapati Deva.",
   "significance": "An inscription links the temple to the general Recherla Rudra; it is named after its sculptor, Ramappa.",
   "architecture": "Kakatiya architecture: a star-shaped platform with a sandstone body and finely carved dolerite pillars.",
   "cultural": "Inscribed by UNESCO in 2021 as the Kakatiya Rudreshwara (Ramappa) Temple.",
   "bestTime": "October to February.",
   "featured": false,
   "eras": [
    "sultanate"
   ],
   "image": null
  },
  {
   "id": 35,
   "slug": "kangra-fort",
   "name": "Kangra Fort",
   "state": "himachal-pradesh",
   "category": "forts-palaces",
   "type": "Fort",
   "city": "Kangra",
   "lat": 32.099,
   "lng": 76.2691,
   "unesco": false,
   "unescoYear": null,
   "description": "A historic hill fort overlooking the Banganga and Manjhi river valleys.",
   "history": "One of the oldest forts in the Himalayan region, associated with the Katoch dynasty.",
   "significance": "One of the oldest forts in the Himalayan region; the Katoch rulers held it for centuries and it was damaged in the 1905 earthquake.",
   "architecture": "Himalayan hill-fort architecture with massive ramparts, gateways and courtyards above a river confluence.",
   "cultural": "The fort sits near the Brajeshwari Devi temple town and is closely tied to the Katoch dynasty's history.",
   "bestTime": "March to June and September to November; winters are cold and monsoon rain is heavy.",
   "featured": false,
   "eras": [],
   "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuB8JS_m9YFe2O9rX7Q0apNMD7e936cjRX-0QLzCLF3T9ZtPVFemLYeXMaTficbM4fJNDzW4d-6kUkMJMPe1t9O2Vb-AHm33jVoj9wnh0HFvJcAoDolrpiu-EkBys-57_wToPSztCIEOe6xUbw_QPXeBTiacCw0xBbYmXazJW3f5BDd_K2g111rCzoQioVtcd_8l2Is-97FasEqXVPcsKqjYdYhgvKPQaA1PFD3Dv0k"
  },
  {
   "id": 36,
   "slug": "bom-jesus-basilica",
   "name": "Basilica of Bom Jesus",
   "state": "goa",
   "category": "colonial-christian",
   "type": "Church",
   "city": "Old Goa",
   "lat": 15.5009,
   "lng": 73.9115,
   "unesco": true,
   "unescoYear": 1986,
   "description": "A Baroque church known for its richly decorated interior and historic significance.",
   "history": "Consecrated in 1605; it houses the remains of St. Francis Xavier.",
   "significance": "Consecrated in 1605; part of the UNESCO-listed Churches and Convents of Goa (1986).",
   "architecture": "Baroque architecture with a plain laterite exterior and a richly decorated interior.",
   "cultural": "Holds the mortal remains of St Francis Xavier and is an important pilgrimage site for Catholics.",
   "bestTime": "November to February; the St Francis Xavier feast falls on 3 December.",
   "featured": false,
   "eras": [
    "mughal"
   ],
   "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuC0w4o60bZdVhVIz1JbQtedTjdu6Ko6qIQZuItC7470cT9CKjYpFeqPBNAJm_DdkS255wHWgRvhaa1EWIwnhb-9-tOGHM4VpoOJy5F51AXyDna5iqCUh8-hOF3A0YQLNL-K5wjui7lrs2WfGjpqd3_3Ln_kpn3stPG453NL8bpwUW84KHucVtSF568j-tLNrmqGRZYUyYaoJ01Lfj2Jbt7yJGQvXympAT9PkL0bd-0"
  },
  {
   "id": 37,
   "slug": "kaziranga-national-park",
   "name": "Kaziranga National Park",
   "state": "assam",
   "category": "natural-heritage",
   "type": "Natural Heritage",
   "city": "Golaghat district",
   "lat": 26.5775,
   "lng": 93.1711,
   "unesco": true,
   "unescoYear": 1985,
   "description": "A protected landscape famous for its one-horned rhinoceros and wetlands.",
   "history": "Established as a reserve in the early 20th century and later declared a national park.",
   "significance": "Declared a UNESCO World Heritage Site in 1985 for its population of Indian one-horned rhinoceroses and rich wildlife.",
   "architecture": "A protected landscape of tall elephant grass, wetlands and woodland on the Brahmaputra floodplain.",
   "cultural": "One of India's best-known conservation success stories; part of Assam's identity and natural heritage.",
   "bestTime": "Roughly November to April; the park is closed during the monsoon.",
   "featured": false,
   "eras": [],
   "image": null
  },
  {
   "id": 38,
   "slug": "airavatesvara-temple",
   "name": "Airavatesvara Temple",
   "state": "tamil-nadu",
   "category": "temples",
   "type": "Temple",
   "city": "Darasuram",
   "lat": 10.9478,
   "lng": 79.356,
   "unesco": true,
   "unescoYear": 2004,
   "description": "A Chola-era temple with finely carved stonework and a distinctive sculptural programme.",
   "history": "Built in the 12th century under Rajaraja Chola II.",
   "significance": "Built by Rajaraja II in the 12th century at Darasuram; part of the 'Great Living Chola Temples'.",
   "architecture": "Chola Dravidian architecture famed for a chariot-shaped mandapa with carved wheels and detailed sculpture.",
   "cultural": "Added in 2004 to the UNESCO 'Great Living Chola Temples' listing.",
   "bestTime": "November to February, when the weather is cooler and drier.",
   "featured": false,
   "eras": [
    "early-medieval"
   ],
   "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuCDfoG1kOW0_DHcVEl9McYRJIy0lL6UM2DtiDVErLk6WGQCGrk1H95C7Q_V6HRcRi4fKqmLJLtQ0g-H_NcpFFSnD9xi_6uECt48oMUjk76t7Q0AH-HXOqARcsuHjA-T711gfP4SoHPuMtgMjS6KRg7PKeHFovxopLFUeJPGC0JRDsnJ66o8LAP_a_9aygzPQd3aBfIYNMIs-SmAbVN4u_r6Zv0Ti8e6jk7zn1Y9wdM"
  },
  {
   "id": 39,
   "slug": "jantar-mantar",
   "name": "Jantar Mantar",
   "state": "rajasthan",
   "category": "monuments",
   "type": "Observatory",
   "city": "Jaipur",
   "lat": 26.9248,
   "lng": 75.8246,
   "unesco": true,
   "unescoYear": 2010,
   "description": "An astronomical observatory containing monumental instruments for observing the sky.",
   "history": "Built by Sawai Jai Singh II in the early 18th century.",
   "significance": "Sawai Jai Singh II built five observatories across northern India; the Jaipur one is the largest and best preserved.",
   "architecture": "Astronomical instruments built as large masonry and stone structures, including the Samrat Yantra sundial.",
   "cultural": "UNESCO-listed in 2010 as an outstanding example of astronomical observation tradition in India.",
   "bestTime": "October to March, when days are mild; summers are very hot.",
   "featured": false,
   "eras": [
    "mughal"
   ],
   "image": null
  },
  {
   "id": 40,
   "slug": "rashtrapati-bhavan",
   "name": "Rashtrapati Bhavan",
   "state": "delhi",
   "category": "colonial-christian",
   "type": "Architecture",
   "city": "New Delhi",
   "lat": 28.6143,
   "lng": 77.1994,
   "unesco": false,
   "unescoYear": null,
   "description": "The grand presidential residence, notable for its monumental scale and Indo-European design.",
   "history": "Designed by Edwin Lutyens and completed in 1929 as the Viceroy’s House.",
   "significance": "Built as the Viceroy's House for the new imperial capital at New Delhi; it became the President of India's residence after independence.",
   "architecture": "Edwin Lutyens's design blending Indian elements (such as the Buddhist-inspired dome and jali screens) with Western classical architecture.",
   "cultural": "The official residence of the President of India, set on Raisina Hill; its Mughal Gardens are opened to visitors on selected dates.",
   "bestTime": "October to March.",
   "featured": false,
   "eras": [
    "modern"
   ],
   "image": null
  },
  {
   "id": 41,
   "slug": "jagannath-temple-puri",
   "name": "Jagannath Temple, Puri",
   "state": "odisha",
   "category": "temples",
   "type": "Temple",
   "city": "Puri",
   "lat": 19.8048,
   "lng": 85.8182,
   "unesco": false,
   "unescoYear": null,
   "description": "A major Hindu pilgrimage temple on the Odisha coast, famed for its towering spire and the annual Rath Yatra.",
   "history": "Traditionally attributed to Anantavarman Chodaganga Deva of the Eastern Ganga dynasty, who began its construction in the 12th century.",
   "significance": "Traditionally attributed to Anantavarman Chodaganga Deva of the Eastern Ganga dynasty in the 12th century; one of the Char Dham pilgrimage sites.",
   "architecture": "Kalinga (Odisha) temple architecture with a tall curvilinear spire on a walled complex.",
   "cultural": "Famous for the annual Rath Yatra, in which the deities are drawn on enormous chariots through Puri. Entry to the inner temple is traditionally restricted to Hindus, so check current rules before visiting.",
   "bestTime": "October to March; the Rath Yatra falls in June–July and draws very large crowds.",
   "featured": false,
   "eras": [
    "early-medieval"
   ],
   "image": null
  },
  {
   "id": null,
   "slug": "mehrangarh-fort",
   "name": "Mehrangarh Fort",
   "state": "rajasthan",
   "category": "forts-palaces",
   "type": "Fort",
   "city": "Jodhpur",
   "lat": null,
   "lng": null,
   "unesco": false,
   "unescoYear": null,
   "description": "Perched 410 feet above the city, Rao Jodha's monolithic stronghold houses the Sheesh Mahal, royal palanquins, and museum treasures carved from burnished red sandstone.",
   "history": "Built from 1459 by Rao Jodha, the founder of Jodhpur.",
   "significance": null,
   "architecture": "Rajput sandstone architecture with jali lattice work.",
   "cultural": null,
   "bestTime": null,
   "featured": false,
   "eras": [
    "sultanate"
   ],
   "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuAY51CHmsrfqB17baH9sUobS7jDAKFO2B5Wvt1Cmkt-41WOeijq9z78rX5jOcbU99c5NiRvgrGF9I4sGPkaC6x9Y4Cz87gNTQwrUBu5aBXAaSdeJrwHxbismhzfTPdoO5NzkztLPmIYMd_3gInHh5mwXu_mXPmQJ3eNPJvJfWiATuCxR5O6t3fRHR1dEwEjSotrKAbrUX9BgcKOtJ9HDd88l4bkiLO5SPhbW5s6nds"
  },
  {
   "id": null,
   "slug": "gwalior-fort",
   "name": "Gwalior Fort",
   "state": "madhya-pradesh",
   "category": "forts-palaces",
   "type": "Fort",
   "city": "Gwalior",
   "lat": null,
   "lng": null,
   "unesco": false,
   "unescoYear": null,
   "description": "Dubbed \"the pearl amongst fortresses in Hind\" by Babur, featuring the iconic Man Mandir Palace decorated with enameled yellow ducks and turquoise mosaic tilework.",
   "history": "The fort complex was built and extended over several centuries, roughly the 8th to 15th centuries CE.",
   "significance": null,
   "architecture": null,
   "cultural": null,
   "bestTime": null,
   "featured": false,
   "eras": [
    "early-medieval",
    "sultanate"
   ],
   "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuBQ6oLZWxutKflYIbB7fM2tb2kBxsJ9BcVYjFTgsgTSJarux3TRRRu5t_KBjMvD8SCuDPLWMa131hGxF9i2vTtjtSUzimFZV-qKxmCPLXG4HtzHBqt9S0_2TdrQhlxZO3pvWUBFRZ6EQufEbKvbscH-vicYxxqLoMm9uak4lrze15VXc4bIBzLjDdZ-0bpPYVNOftYirnbs4NDhvfq3nwQkAZaijMB_fHTuV2cbJMI"
  }
 ]
};
