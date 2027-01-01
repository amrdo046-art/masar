(()=>{
const icons={"Map":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-map\" aria-hidden=\"true\"><path d=\"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z\"></path><path d=\"M15 5.764v15\"></path><path d=\"M9 3.236v15\"></path></svg>","MapPin":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-map-pin\" aria-hidden=\"true\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"></path><circle cx=\"12\" cy=\"10\" r=\"3\"></circle></svg>","Navigation":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-navigation\" aria-hidden=\"true\"><polygon points=\"3 11 22 2 13 21 11 13 3 11\"></polygon></svg>","Users":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-users\" aria-hidden=\"true\"><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path><path d=\"M16 3.128a4 4 0 0 1 0 7.744\"></path><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"></path><circle cx=\"9\" cy=\"7\" r=\"4\"></circle></svg>","UserRoundPlus":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-user-round-plus\" aria-hidden=\"true\"><path d=\"M2 21a8 8 0 0 1 13.292-6\"></path><circle cx=\"10\" cy=\"8\" r=\"5\"></circle><path d=\"M19 16v6\"></path><path d=\"M22 19h-6\"></path></svg>","Plus":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-plus\" aria-hidden=\"true\"><path d=\"M5 12h14\"></path><path d=\"M12 5v14\"></path></svg>","User":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-user\" aria-hidden=\"true\"><path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\"></path><circle cx=\"12\" cy=\"7\" r=\"4\"></circle></svg>","Search":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-search\" aria-hidden=\"true\"><path d=\"m21 21-4.34-4.34\"></path><circle cx=\"11\" cy=\"11\" r=\"8\"></circle></svg>","CircleCheck":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-circle-check\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"m9 12 2 2 4-4\"></path></svg>","Check":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-check\" aria-hidden=\"true\"><path d=\"M20 6 9 17l-5-5\"></path></svg>","Clock3":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-clock3 lucide-clock-3\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"M12 6v6h4\"></path></svg>","ChevronLeft":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-chevron-left\" aria-hidden=\"true\"><path d=\"m15 18-6-6 6-6\"></path></svg>","X":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-x\" aria-hidden=\"true\"><path d=\"M18 6 6 18\"></path><path d=\"m6 6 12 12\"></path></svg>","LocateFixed":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-locate-fixed\" aria-hidden=\"true\"><line x1=\"2\" x2=\"5\" y1=\"12\" y2=\"12\"></line><line x1=\"19\" x2=\"22\" y1=\"12\" y2=\"12\"></line><line x1=\"12\" x2=\"12\" y1=\"2\" y2=\"5\"></line><line x1=\"12\" x2=\"12\" y1=\"19\" y2=\"22\"></line><circle cx=\"12\" cy=\"12\" r=\"7\"></circle><circle cx=\"12\" cy=\"12\" r=\"3\"></circle></svg>","Crosshair":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-crosshair\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><line x1=\"22\" x2=\"18\" y1=\"12\" y2=\"12\"></line><line x1=\"6\" x2=\"2\" y1=\"12\" y2=\"12\"></line><line x1=\"12\" x2=\"12\" y1=\"6\" y2=\"2\"></line><line x1=\"12\" x2=\"12\" y1=\"22\" y2=\"18\"></line></svg>","Phone":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-phone\" aria-hidden=\"true\"><path d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384\"></path></svg>","MessageCircle":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-message-circle\" aria-hidden=\"true\"><path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\"></path></svg>","Settings":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-settings\" aria-hidden=\"true\"><path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\"></path><circle cx=\"12\" cy=\"12\" r=\"3\"></circle></svg>","Route":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-route\" aria-hidden=\"true\"><circle cx=\"6\" cy=\"19\" r=\"3\"></circle><path d=\"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15\"></path><circle cx=\"18\" cy=\"5\" r=\"3\"></circle></svg>","Store":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-store\" aria-hidden=\"true\"><path d=\"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5\"></path><path d=\"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244\"></path><path d=\"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05\"></path></svg>","ChartNoAxesColumn":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-chart-no-axes-column\" aria-hidden=\"true\"><path d=\"M5 21v-6\"></path><path d=\"M12 21V3\"></path><path d=\"M19 21V9\"></path></svg>","Compass":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-compass\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\"></path></svg>","RefreshCw":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-refresh-cw\" aria-hidden=\"true\"><path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"></path><path d=\"M21 3v5h-5\"></path><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"></path><path d=\"M8 16H3v5\"></path></svg>","WifiOff":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-wifi-off\" aria-hidden=\"true\"><path d=\"M12 20h.01\"></path><path d=\"M8.5 16.429a5 5 0 0 1 7 0\"></path><path d=\"M5 12.859a10 10 0 0 1 5.17-2.69\"></path><path d=\"M19 12.859a10 10 0 0 0-2.007-1.523\"></path><path d=\"M2 8.82a15 15 0 0 1 4.177-2.643\"></path><path d=\"M22 8.82a15 15 0 0 0-11.288-3.764\"></path><path d=\"m2 2 20 20\"></path></svg>","CircleAlert":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-circle-alert\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\"></line><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\"></line></svg>","CloudCheck":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-cloud-check\" aria-hidden=\"true\"><path d=\"m17 15-5.5 5.5L9 18\"></path><path d=\"M5.516 16.07A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 3.501 7.327\"></path></svg>","BriefcaseBusiness":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-briefcase-business\" aria-hidden=\"true\"><path d=\"M12 12h.01\"></path><path d=\"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2\"></path><path d=\"M22 13a18.15 18.15 0 0 1-20 0\"></path><rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\"></rect></svg>","CalendarDays":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-calendar-days\" aria-hidden=\"true\"><path d=\"M8 2v3\"></path><path d=\"M16 2v3\"></path><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"></rect><path d=\"M3 9h18\"></path><path d=\"M8 13h.01\"></path><path d=\"M12 13h.01\"></path><path d=\"M16 13h.01\"></path><path d=\"M8 17h.01\"></path><path d=\"M12 17h.01\"></path><path d=\"M16 17h.01\"></path></svg>","Radar":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-radar\" aria-hidden=\"true\"><path d=\"M19.07 4.93A10 10 0 0 0 6.99 3.34\"></path><path d=\"M4 6h.01\"></path><path d=\"M2.29 9.62A10 10 0 1 0 21.31 8.35\"></path><path d=\"M16.24 7.76A6 6 0 1 0 8.23 16.67\"></path><path d=\"M12 18h.01\"></path><path d=\"M17.99 11.66A6 6 0 0 1 15.77 16.67\"></path><circle cx=\"12\" cy=\"12\" r=\"2\"></circle><path d=\"m13.41 10.59 5.66-5.66\"></path></svg>","UserRound":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-user-round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"5\"></circle><path d=\"M20 21a8 8 0 0 0-16 0\"></path></svg>","Flag":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-flag\" aria-hidden=\"true\"><path d=\"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528\"></path></svg>","History":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-rotate-ccw-clock\" aria-hidden=\"true\"><path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"></path><path d=\"M3 3v5h5\"></path><path d=\"M12 7v5l4 2\"></path></svg>","Menu":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-menu\" aria-hidden=\"true\"><path d=\"M4 5h16\"></path><path d=\"M4 12h16\"></path><path d=\"M4 19h16\"></path></svg>","Play":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-play\" aria-hidden=\"true\"><path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\"></path></svg>","Square":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-square\" aria-hidden=\"true\"><rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"></rect></svg>","PenLine":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-pen-line\" aria-hidden=\"true\"><path d=\"M13 21h8\"></path><path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"></path></svg>","MapPinCheck":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-map-pin-check\" aria-hidden=\"true\"><path d=\"M19.43 12.935c.357-.967.57-1.955.57-2.935a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 32.197 32.197 0 0 0 .813-.728\"></path><circle cx=\"12\" cy=\"10\" r=\"3\"></circle><path d=\"m16 18 2 2 4-4\"></path></svg>","CloudOff":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-cloud-off\" aria-hidden=\"true\"><path d=\"M10.94 5.274A7 7 0 0 1 15.71 10h1.79a4.5 4.5 0 0 1 4.222 6.057\"></path><path d=\"M18.796 18.81A4.5 4.5 0 0 1 17.5 19H9A7 7 0 0 1 5.79 5.78\"></path><path d=\"m2 2 20 20\"></path></svg>","Ellipsis":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-ellipsis\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"1\"></circle><circle cx=\"19\" cy=\"12\" r=\"1\"></circle><circle cx=\"5\" cy=\"12\" r=\"1\"></circle></svg>","Download":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-download\" aria-hidden=\"true\"><path d=\"M12 15V3\"></path><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"></path><path d=\"m7 10 5 5 5-5\"></path></svg>","Trash2":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-trash2 lucide-trash-2\" aria-hidden=\"true\"><path d=\"M10 11v6\"></path><path d=\"M14 11v6\"></path><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\"></path><path d=\"M3 6h18\"></path><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"></path></svg>","FileSpreadsheet":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-file-spreadsheet\" aria-hidden=\"true\"><path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"></path><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"></path><path d=\"M8 13h2\"></path><path d=\"M14 13h2\"></path><path d=\"M8 17h2\"></path><path d=\"M14 17h2\"></path></svg>","UserCheck":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-user-check\" aria-hidden=\"true\"><path d=\"m16 11 2 2 4-4\"></path><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path><circle cx=\"9\" cy=\"7\" r=\"4\"></circle></svg>","ClipboardCheck":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-clipboard-check\" aria-hidden=\"true\"><rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"></rect><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"></path><path d=\"m9 14 2 2 4-4\"></path></svg>","List":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-list\" aria-hidden=\"true\"><path d=\"M3 5h.01\"></path><path d=\"M3 12h.01\"></path><path d=\"M3 19h.01\"></path><path d=\"M8 5h13\"></path><path d=\"M8 12h13\"></path><path d=\"M8 19h13\"></path></svg>","Filter":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-funnel\" aria-hidden=\"true\"><path d=\"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z\"></path></svg>","Send":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-send\" aria-hidden=\"true\"><path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\"></path><path d=\"m21.854 2.147-10.94 10.939\"></path></svg>","SlidersHorizontal":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-sliders-horizontal\" aria-hidden=\"true\"><path d=\"M10 5H3\"></path><path d=\"M12 19H3\"></path><path d=\"M14 3v4\"></path><path d=\"M16 17v4\"></path><path d=\"M21 12h-9\"></path><path d=\"M21 19h-5\"></path><path d=\"M21 5h-7\"></path><path d=\"M8 10v4\"></path><path d=\"M8 12H3\"></path></svg>","NotebookPen":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-notebook-pen\" aria-hidden=\"true\"><path d=\"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4\"></path><path d=\"M2 6h4\"></path><path d=\"M2 10h4\"></path><path d=\"M2 14h4\"></path><path d=\"M2 18h4\"></path><path d=\"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\"></path></svg>","ChevronDown":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-chevron-down\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\"></path></svg>","LockKeyhole":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-lock-keyhole\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"16\" r=\"1\"></circle><rect x=\"3\" y=\"10\" width=\"18\" height=\"12\" rx=\"2\"></rect><path d=\"M7 10V7a5 5 0 0 1 10 0v3\"></path></svg>","MapPinned":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-map-pinned\" aria-hidden=\"true\"><path d=\"M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0\"></path><circle cx=\"12\" cy=\"8\" r=\"2\"></circle><path d=\"M8.714 14h-3.71a1 1 0 0 0-.948.683l-2.004 6A1 1 0 0 0 3 22h18a1 1 0 0 0 .948-1.316l-2-6a1 1 0 0 0-.949-.684h-3.712\"></path></svg>"};

'use strict';
const $=s=>document.querySelector(s),root=$('#masar'),ic=n=>icons[n]||'',esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c])),now=()=>Date.now(),uid=()=>crypto.randomUUID(),day=86400000;
const btn=(a,t,i='',cl='outline')=>`<button type="button" data-do="${esc(a)}" class="${cl}">${ic(i)}${esc(t)}</button>`,tag=(t,c='')=>`<span class="tag ${c}">${esc(t)}</span>`,txt=(t)=>`<div class="small">${esc(t)}</div>`;
const formats=new Map();function eg(t,o){let k=JSON.stringify(o);if(!formats.has(k))formats.set(k,new Intl.DateTimeFormat('ar-EG',{timeZone:'Africa/Cairo',...o}));return formats.get(k).format(t)}const todayFmt=()=>date(now()),date=t=>eg(t,{day:'numeric',month:'long',year:'numeric'}),clock=t=>eg(t,{hour:'numeric',minute:'2-digit'}),recent=t=>!t?'لا يوجد تحديث':now()-t<60000?'منذ لحظات':now()-t<3600000?'منذ '+Math.floor((now()-t)/60000)+' د':date(t)+' · '+clock(t);
const pos=s=>[+s.lat,+s.lng],dist=(a,b)=>a&&b?Math.round(111195*Math.hypot(a.lat-b.lat,(a.lng-b.lng)*Math.cos(b.lat*Math.PI/180))):Infinity,met=n=>isFinite(n)?n>=1000?(n/1000).toFixed(1)+' كم':n+' م':'',norm=v=>String(v||'').toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[^\p{L}\p{N}]/gu,''),digits=v=>String(v||'').replace(/[٠-٩]/g,c=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(c))),phone=v=>digits(v).replace(/\D/g,'').replace(/^00/,'').replace(/^0(?=1\d{9}$)/,'20');
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('msr.web.v1.'+k))??d}catch{return d}},save=(k,v)=>{try{localStorage.setItem('msr.web.v1.'+k,JSON.stringify(v));return true}catch{toast('المساحة ممتلئة. لم يتم الحفظ على الجهاز');return false}};
let db=load('state',null),queue=load('queue',[]),faults=load('faults',[]),demo=false,manager=false,tab='home',selected='',filter='all',agent='',busy=false,online=false,ready=false,session=null,watch=null,geo=null,lastPing=0,map,picker,toastTimer,activeSheet='',spots=[],plan=[],pick=null,oldMapView=null,installed=null,authError='',lastView='',swReady=false;
root.innerHTML='<div id="view"><div class="splash">مَسار</div></div><div id="veil"></div><div role="status" id="toast"></div>';
let optimized=null,range=1500,pins=[],places=[],params,nextPage
function purge(){
 const cut=now()-7*day
 if(db)db.events=db.events.filter(e=>e.type!=='visit'||e.time>cut);queue=queue.filter(e=>e.type!=='visit'||e.time>cut);faults=faults.filter(f=>f.b.type!=='visit'||f.b.time>cut);
 for(const m of db?.team||[])if(m.stamp<=cut)m.position=null
 for(const k of Object.keys(localStorage).filter(k=>k.startsWith('msr.web.v1.visit.')))if(load(k,null)?.time<=cut)localStorage.removeItem(k)
 if(!demo){if(db)save('state',db);save('queue',queue);save('faults',faults)}
}
purge();setInterval(purge,60000)
const launchUrl=u=>window.open(u,'_blank','noopener')
const linkOut=(u,t)=>'<a class="outline" rel="noopener noreferrer" target="_blank" href="'+esc(u)+'">'+esc(t)+'</a>'
const pointLink=(p,t='فتح الموقع')=>!hasPin(p)?txt('الموقع غير محدد'):linkOut('https://www.google.com/maps/search/?api=1&query='+pos(p).join(','),t)
const card=html=>'<article class="box stack">'+html+'</article>'
const stack=html=>'<div class="stack">'+html+'</div>'
const cairoDay=t=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit'}).format(t);
let logDay=cairoDay(now());
function proof(e){
 if(!e)return
 const dur=Math.round((e.time-e.start)/1000)
 sheet('تفاصيل الزيارة',stack('<b>'+esc(shop(e.shop)?.name||e.shop_name||'عميل')+'</b>'+txt(date(e.time)+' · '+clock(e.start)+' — '+clock(e.time))+txt(Math.floor(dur/60)+' د و'+dur%60+' ث · '+e.result+' · '+e.check)+['a','z'].map((k,i)=>e[k]&&now()-e.time<7*day?pointLink(e[k],(i?'نهاية':'بداية')+' الزيارة · دقة '+e[k].acc+' م'):txt((i?'النهاية':'البداية')+' · '+(now()-e.time>=7*day?'انتهت مدة الاحتفاظ':'الموقع غير متاح'))).join('')+txt(e.note||'')+btn('detail:'+e.shop,'ملف العميل')))
}
async function reviews(){
 const {list}=await api({op:'reviews'})
 function snapshot(x){if(!x)return '<b>حذف العميل</b>';let s=JSON.parse(x);return '<b>'+esc(s.name)+'</b>'+txt([s.phone,s.area,s.address,s.note,staff(s.agent)?.name,s.kind].filter(Boolean).join(' · '))+pointLink(s,pos(s).join(', '))}
 sheet('طلبات العملاء وسجل التعديلات',stack(list.map(r=>card(tag(({approved:'مقبول',pending:'قيد المراجعة',rejected:'مرفوض'})[r.status],r.status==='pending'?'gold':'')+txt((staff(r.who)?.name||r.who)+' · '+date(r.stamp)+' '+clock(r.stamp))+snapshot(r.prev)+'<hr>المطلوب'+snapshot(r.next)+(r.status==='pending'&&admin()?'<div class="actions">'+btn('approve:'+r.rid,r.next?'اعتماد':'تأكيد الحذف','','primary')+btn('reject:'+r.rid,'رفض','','danger')+'</div>':txt(r.decided?date(r.decided)+' · '+clock(r.decided):'')))).join('')||txt('لا توجد طلبات')))
}
function numInput(k,t,opt=false){return '<label>'+t+'<input name="'+k+'" type="number" min="0" step="any" inputmode="decimal" '+(opt?'':'required')+'></label>'}
async function fuel(){
 const {list}=await api({op:'fuel'}),mine=list.find(x=>x.agent===db.id&&!x.closed),n=x=>Number(x).toFixed(1)
 const form=(op,content,title)=>'<form id="'+op+'" data-trip="'+(mine?.rid||'')+'" class="stack box">'+content+'<button class="primary">'+title+'</button></form>'
 let html=txt('سجّل قراءة العداد وكل تموينة ورصيد الخزان باللتر في البداية والنهاية. لو بتفوّل بالكامل في المرتين اكتب نفس الرصيد وسجل التفويل الأخير.')
 html+=mine?'<b>'+esc(mine.car)+' · العداد '+mine.start+'</b>'+form('fill',numInput('liters','لترات التموين')+numInput('cost','إجمالي الجنيهات'),'إضافة تموينة')+form('park',numInput('odo','عداد النهاية')+numInput('tank','المتبقي باللتر (اختياري)',true)+'<label>ظروف الطريق<select name="slow"><option value="">عادية</option><option value="1">زحام أو توقف طويل</option></select></label>'+inp('note','ملاحظة'),'إنهاء الرحلة'):form('drive',inp('car','رقم العربية','',true)+numInput('odo','عداد البداية بالكيلومتر')+numInput('rate','الاستهلاك المعتاد باللتر لكل ١٠٠ كم')+numInput('tank','رصيد الخزان باللتر (اختياري)',true),'بدء رحلة')
 html+='<h3>آخر الرحلات</h3>'
 for(let d of list)html+=card('<b>'+esc(d.car)+' · '+esc(staff(d.agent)?.name)+' · '+date(d.opened)+'</b>'+txt(d.closed?'العداد '+d.start+' ← '+d.end+' · '+n(d.end-d.start)+' كم':'جارية من '+clock(d.opened))+txt('GPS '+n(d.gps)+' كم · تغطية '+d.coverage+'٪ · توقف تقريبي '+Math.round(d.idle/60)+' د')+txt('تموين '+n(d.liters)+' لتر · '+n(d.cost)+' ج')+d.fills.map(f=>txt(clock(f.stamp)+' · '+f.liters+' لتر / '+f.cost+' ج')).join('')+(d.closed?txt('المتوقع '+n(d.target)+' لتر · المستهلك '+(d.used==null?'غير معلوم':n(d.used)+' لتر')+' · '+(d.note||'')):'')+d.flags.map(x=>'<div class="note">⚠ '+esc(x)+'</div>').join(''))
 sheet('العربية والبنزين',stack(html+txt('الفروق للمراجعة فقط. يزداد هامش التفاوت في الزحام والتوقف.')))
}
async function fuelSubmit(f,d){
 const op=f.id
 await api({op,rid:op==='park'?f.dataset.trip:uid(),trip:f.dataset.trip,car:d.car,odo:+d.odo,rate:+d.rate,tank:d.tank?+d.tank:null,liters:+d.liters,cost:+d.cost,slow:!!d.slow,note:d.note})
 await fuel()
}
function orderByRoad(matrix){
 let path=[0],left=new Set(matrix.slice(1).map((_,i)=>i+1))
 while(left.size){let row=matrix[path.at(-1)],j=[...left].reduce((x,y)=>row[x]<=row[y]?x:y);path.push(j);left.delete(j)}
 const length=p=>p.reduce((sum,x,i)=>sum+(i?matrix[p[i-1]][x]:0),0)
 const initial=matrix.map((_,i)=>i)
 if(length(initial)<length(path))path=initial
 for(let k=0;k<4;k++){
 let old=length(path)
 for(let i=1;i<path.length;i++)for(let j=i+1;j<path.length;j++){
 const trial=[...path.slice(0,i),...path.slice(i,j+1).reverse(),...path.slice(j+1)]
 if(length(trial)<length(path))path=trial
 }
 if(length(path)===old)break
 }
 return path.slice(1)
}
async function improve(){
 optimized=null
 const start=activeLine()?.start||geo||await gpsOnce(),stops=route().filter(s=>!seen(s)).slice(0,39)
 if(!start||!stops.length)return toast('حدد موقعك وتأكد من وجود زيارات متبقية')
 const points=[start,...stops].map(({lat,lng})=>({lat,lng}))
 let matrix,method='مسافات الطرق'
 try{matrix=(await api({op:'roads',points})).matrix;if(!matrix||matrix.some(r=>r.some(x=>!Number.isFinite(x))))throw Error()}catch{matrix=points.map(a=>points.map(b=>dist(a,b)));method='مسافات مباشرة لعدم توفر الطرق'}
 const path=orderByRoad(matrix)
 optimized={ids:path.map(i=>stops[i-1].id),text:method+' · '+stops.length+' محطة · '+met(Math.round(path.reduce((s,i,k)=>s+matrix[k?path[k-1]:0][i],0)))}
 selected=optimized.ids[0];render();toast(optimized.text)
}
function whatsapp(p){const n=phone(p);return /^\d{8,15}$/.test(n)?linkOut('https://wa.me/'+n,'واتساب · '+n):''}
function queryName(){const q=$('[name=activity]').value.trim();if(!q)throw Error('اكتب المجال');return q}
function mapSearch(){launchUrl('https://www.google.com/maps/search/'+encodeURIComponent(queryName())+'/@'+pos(center).join(',')+','+Math.max(8,Math.round(14-Math.log2(range/1500)))+'z')}
function knownSpot(p,list=db.shops){
 const id=p.place?'gplace:'+p.place:p.source
 return list.some(x=>(id&&(x.source===id||p.place&&x.place===p.place))||(p.phone&&phone(p.phone)&&phone(p.phone)===phone(x.phone))||(norm(p.name)&&norm(x.name)===norm(p.name)&&(hasPin(p)&&hasPin(x)?dist(p,x)<80:!p.address||!x.address||norm(p.address).includes(norm(x.address))||norm(x.address).includes(norm(p.address))||!hasPin(p))))
}
async function searchGoogle(more){
 if(!db.places)return mapSearch()
 const f=$('#found'),q=queryName()
 if(!more){places=[];params={op:'places',lat:center.lat,lng:center.lng,q,radius:range}}
 const data=await api({...params,page:more?nextPage:undefined})
 if(!f.isConnected||$('[name=activity]').value.trim()!==q)return
 for(const p of data.list)if(!knownSpot(p)&&!knownSpot(p,places))places.push(p)
 nextPage=data.page
 if(picker){picker.remove();picker=null}
 f.innerHTML='<strong dir="ltr">Google Maps</strong>'+(places.map(p=>card('<b>'+esc(p.name)+'</b>'+txt(p.address||'')+txt(p.credits||'')+whatsapp(p.phone)+linkOut('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.name)+'&query_place_id='+encodeURIComponent(p.place),'فتح الموقع'))).join('')||txt('لا توجد نتائج جديدة'))+(nextPage?btn('morePlaces','المزيد'):'')
}
async function findPin(){
 const f=$('#shopForm').elements,q=f.searchPlace.value.trim()||[f.namedItem('name').value,f.address.value,f.area.value].join(' ')
 const p=picker?.getCenter()||geo||{}
 const coords=digits(q).match(/^\s*(-?\d{1,2}\.\d+)\s*[,، ]\s*(-?\d{1,3}\.\d+)\s*$/)
 if(coords){const target={lat:+coords[1],lng:+coords[2]};if(!hasPin(target))return toast('راجع الإحداثيات');setPin(target);picker?.setZoom(18);$('#suggestions').innerHTML='';return}
 const data=await api({op:'lookup',q,lat:p.lat,lng:p.lng})
 pins=data.list
 if($('#suggestions'))$('#suggestions').innerHTML=pins.map((s,i)=>btn('pin:'+i,s.name)).join('')||txt('لم نجد المكان. جرّب اسم الشارع والمدينة.')
}

function toast(t){$('#toast').textContent=t;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').textContent='',3900)}
function sheet(title,body,key='sheet'){close();activeSheet=key;$('#veil').innerHTML=`<section class="sheet" role="dialog" aria-label="${esc(title)}"><div class="between"><h2>${esc(title)}</h2><button type="button" class="round" aria-label="إغلاق" data-do="close">${ic('X')}</button></div>${body}</section>`;document.body.style.overflow='hidden'}
function close(){if(picker){picker.remove();picker=null}$('#veil').innerHTML='';activeSheet='';document.body.style.overflow=''}
function sample(){
 const t=now(),d=new Date(t);d.setUTCHours(9,0,0,0)
 const shops=[['مستحضرات الندى','شارع البحر',30.7926,31.0006],['ماركت الصفوة','شارع البحر',30.7948,31.0031],['عطور مريم','ميدان الشون',30.7979,31.0057],['بيت الجمال','شارع البحر',30.7941,31.0042],['روعة كوزمتكس','ميدان الشون',30.7963,31.0062],['ماركت الوفاء','ميدان الشون',30.7986,31.0038]].map(([name,area,lat,lng],i)=>({id:'shop'+i,name,area,address:area+'، المحلة الكبرى',lat,lng,phone:'',note:'بيانات للتجربة فقط',agent:'owner',kind:i>2?'lead':'client',rev:1}))
 const events=[0,1,2,3,4,5].map(i=>({id:'v'+i,shop:i?'shop1':'shop0',agent:'owner',type:'visit',time:i?(+d-i*day+(i===5?6:0)*3600000):t-80000,start:i?(+d-i*day+(i===5?6:0)*3600000-300000):t-360000,result:i===5?'مغلق':'بيع',check:'متطابق',dist:17,note:''}))
 return {id:'owner',team:[{id:'owner',name:'أحمد سالم',active:1,position:{lat:30.7939,lng:31.0025,acc:12,t},stamp:t}],shops,events}
}
function useDemo(){localStorage.removeItem('msr.web.v1.daily.demo.owner.order');localStorage.removeItem('msr.web.v1.daily.demo.owner');currentLine=optimized=null;authError='';demo=true;db=sample();db.previewLines={owner:[{name:"البحر",key:"a",ids:["shop0","shop1","shop3"]},{name:"الشون",key:"b",ids:["shop2","shop4","shop5"]}]};manager=false;tab='home';selected='shop1';session=null;geo=db.team[0].position;ready=true;online=false;render()}
const admin=()=>db?.id==='owner',staff=id=>db.team.find(t=>t.id===id),shop=id=>db?.shops.find(s=>s.id===id),own=s=>s.agent===db.id,seen=s=>db.events.find(v=>v.type==='visit'&&v.shop===s.id&&date(v.time)===date(now())),assigned=()=>db.shops.filter(s=>manager?!agent||s.agent===agent:own(s)),locationOf=()=>manager?staff(agent||db.id)?.position:geo;
async function api(body){
 const token=sessionStorage.getItem('masar.web.session')||''
 const r=await fetch('https://dvnfdrmzeadmkejkgluw.supabase.co/functions/v1/field',{method:'POST',headers:{'content-type':'application/json','x-masar':'1','x-masar-session':token},cache:'no-store',body:JSON.stringify(body),signal:AbortSignal.timeout(25000)})
 if(!r.headers.get('content-type')?.includes('json'))throw new Error('افتح التطبيق أونلاين وسجّل الدخول')
 const data=await r.json();if(!r.ok){if(r.status===401){sessionStorage.removeItem('masar.web.session');sessionStorage.removeItem('masar.web.user');}throw Object.assign(new Error(data.error||'تعذرت المزامنة'),{status:r.status})}
 if(['login','setup'].includes(body.op)&&data.token){localStorage.removeItem('msr.web.v1.state');sessionStorage.setItem('masar.web.session',data.token);sessionStorage.setItem('masar.web.user',data.id)}
 if(body.op==='logout'){sessionStorage.removeItem('masar.web.session');sessionStorage.removeItem('masar.web.user')}
 return data
}
function local(b){
 if(b.op==='shop'){let old=shop(b.id);if(old)Object.assign(old,b,{rev:(b.rev||0)+1});else db.shops.push({...b,rev:1})}
 if(b.op==='event'&&!db.events.some(x=>x.id===b.id)){db.events.unshift({...b});if(b.result==='بيع'&&shop(b.shop)?.kind==='lead')shop(b.shop).kind='client'}
}
function enqueue(b){
 if(!demo){const q=[...queue,{...b,by:db.id}];if(!save('queue',q))return false;queue=q}
 local(b);if(!demo){save('state',db);setTimeout(sync,20)}return true
}
const emailInput=(v='',fixed=false)=>'<label>الإيميل<input type="email" dir="ltr" name="email" autocomplete="username" maxlength="254" autocapitalize="off" spellcheck="false" value="'+esc(v)+'" '+(fixed?'readonly':'')+' required></label>';
const passwordInput=(kind='new-password')=>'<label>كلمة المرور<input name="password" type="password" dir="ltr" maxlength="72" '+(kind==='new-password'?'minlength="10"':'')+' autocomplete="'+kind+'" required></label>';
const repeatPassword=()=>'<label>تأكيد كلمة المرور<input name="confirm" type="password" dir="ltr" minlength="10" maxlength="72" autocomplete="new-password" required></label>';
// Remember only the email in app storage. Passwords belong to the browser's credential vault.
const rememberedEmailKey='masar.web.remember.email.v1';
function rememberedEmail(){try{return localStorage.getItem(rememberedEmailKey)||''}catch{return ''}}
function rememberEmail(email){try{if(email)localStorage.setItem(rememberedEmailKey,email);else localStorage.removeItem(rememberedEmailKey)}catch{}}
function rememberCredentials(data){
 if(data.remember!=='on'){rememberEmail('');return}
 const email=String(data.email||'').trim();
 rememberEmail(email);
 // On supporting browsers this requests native, user-controlled password saving.
 // Do not wait for a prompt or store a password ourselves.
 if(window.PasswordCredential&&navigator.credentials?.store){
  try{void navigator.credentials.store(new PasswordCredential({id:email,password:data.password})).catch(()=>{})}catch{}
 }
}
function rememberControl(){return '<label class="rememberLogin" style="display:flex;align-items:center;gap:9px;cursor:pointer"><input style="appearance:auto;width:19px;height:19px;min-height:0;padding:0;margin:0;flex:none;accent-color:#087c78" id="rememberLogin" name="remember" type="checkbox" '+(rememberedEmail()?'checked':'')+'><span>حفظ الإيميل وكلمة المرور على هذا الجهاز</span></label><p class="small">يُحفظ الإيميل هنا، وكلمة المرور في مدير كلمات مرور المتصفح بعد موافقتك. لا تستخدم الحفظ على جهاز مشترك.</p>'}
function login(message=''){
 stop(false);close();ready=false;db=null;authError='locked';demo=false;session=null;agent='';selected='';tab='home';plan=[];
 if(map){map.remove();map=null}
 $('#view').innerHTML='<section class="login"><div class="loginTop"><img src="./favicon.svg" width="66" height="66" alt=""><h1>مَسار</h1><p>العملاء والزيارات الميدانية</p></div><form id="signin" class="box stack" method="post" autocomplete="on"><h2>تسجيل الدخول</h2>'+emailInput(rememberedEmail())+passwordInput('current-password')+rememberControl()+'<div class="small" role="alert">'+esc(message)+'</div><button class="primary w">دخول</button><div id="owner-setup-action" hidden>'+btn('setupOwner','تسجيل المدير لأول مرة','LockKeyhole','outline w')+'</div>'+btn('demo','جرّب ببيانات افتراضية','Map','text')+'</form></section>';
 void api({op:'setup_status'}).then(r=>{const setup=$('#owner-setup-action');if(setup)setup.hidden=!r.setup}).catch(()=>{const setup=$('#owner-setup-action');if(setup)setup.hidden=false});
}
function setupOwner(){
 sheet('تسجيل المدير لأول مرة','<form id="setupOwnerForm" class="stack" method="post" autocomplete="on"><div class="note">سجّل بريد المدير وكلمة مروره مرة واحدة. لحماية عملائك، أدخل كود المدير الحالي الذي استلمته عند إنشاء النظام. بعدها الإيميل وكلمة المرور هما طريقة الدخول الوحيدة.</div>'+emailInput(rememberedEmail())+passwordInput()+repeatPassword()+rememberControl()+'<label>كود تفعيل المدير الحالي<input name="code" type="password" dir="ltr" maxlength="80" autocomplete="off" required></label><div class="small">كلمة المرور 10 أحرف على الأقل. استخدم بريدًا تملكه.</div><button class="primary w">تفعيل حساب المدير</button></form>')
}
function rotateForm(member){
 sheet(member.email?'إعادة تعيين كلمة المرور':'تفعيل حساب '+member.name,'<form id="rotateMember" class="stack"><input type="hidden" name="id" value="'+esc(member.id)+'">'+emailInput(member.email||'',!!member.email)+passwordInput()+repeatPassword()+'<div class="note">سيتم إغلاق جلسات المندوب السابقة. شارك كلمة المرور الجديدة معه بشكل خاص.</div><button class="primary w">حفظ كلمة المرور</button></form>')
}
async function sync(){
 if(demo||busy||authError)return
 busy=true
 try{
 const cached=!!db&&!queue.length&&ready&&online
 let state=await api({op:'state',unlocated:true,id:cached?db.id:null,rev:cached?db.rev:null})
 if(state.unchanged)state={...db,team:state.team,daily:state.daily}
 if(!demo&&state.lines&&!db?.lines&&load(lineKey(state.id),[]).length)toast('افتح خطوط السير لمراجعة المزامنة')
 if(db&&state.id!==db.id){localStorage.removeItem('msr.web.v1.state');location.reload();return}

 if(db&&state.id!==db.id){session=null;geo=null;manager=false;agent='';selected='';close();stop(false)}
 online=true;authError=''
 const first=!ready,previous=db?.events?.[0]?.id
 let changed=false
 for(const b of [...queue]){
  if(b.by!==state.id)continue
  try{await api(b);changed=true}
  catch(e){if(![400,409,403].includes(e.status))throw e
    changed=true;faults.push({b,error:e.message});save('faults',faults);toast(e.message)
  }
  queue=queue.filter(x=>x!==b);save('queue',queue)
 }
 if(changed)state=await api({op:'state',unlocated:true})
 db=state
 const dk=dailyKey(),pendingPlan=load(dk,{})
 if(pendingPlan.date===cairoDay(now())&&pendingPlan.pending){
  const ids=pendingPlan.ids.filter(k=>db.shops.some(s=>s.id===k&&s.agent===db.id))
  try{
   await api({op:'daily',date:pendingPlan.date,ids})
   if(load(dk,{}).stamp===pendingPlan.stamp)save(dk,{date:pendingPlan.date,ids})
  }catch(e){toast('خطة اليوم محفوظة محليًا · لم تتم المزامنة')}
 }else if(state.daily&&Array.isArray(state.daily.ids))save(dk,state.daily)
 for(const b of queue)if(b.by===db.id)local(b)
 save('state',db)
 if(watch===null&&load('stop.'+db.id,false)){save('stop.'+db.id,false)}
 if(first){plan=load('plan.'+db.id+date(now()),[]);manager=admin()&&load('mode','manager')==='manager';session=load('visit.'+db.id,null);ready=true}
 if(!first&&manager&&previous!==db.events[0]?.id&&db.events[0]?.type==='visit')toast('زيارة جديدة · '+(shop(db.events[0].shop)?.name||'')+' · '+db.events[0].result)
 if(!activeSheet&&!$('#filter:focus')&&!$('#areaSelect:focus'))render(!first)
 }catch(e){
 online=false
 if(e.status===403||e.status===401){localStorage.removeItem('msr.web.v1.state');login(e.message==='سجّل دخولك'?'':e.message);return}
 if(!db){$('#view').innerHTML=`<div class="empty"><img src="./favicon.svg" width="56"><h2>مَسار</h2><p>يلزم اتصال أول مرة لفتح فريقك.</p>${txt(e.message)}${btn('retry','حاول تاني','RefreshCw','primary')}${btn('demo','جرّب ببيانات افتراضية')}</div>`}
 else if(!ready&&db){manager=admin()&&load('mode','manager')==='manager';session=load('visit.'+db.id,null);plan=load('plan.'+db.id+date(now()),[]);ready=true}if(db&&!activeSheet&&!$('#filter:focus'))render(true)
 }finally{busy=false}
}
function best(s){
 const vs=db.events.filter(e=>e.shop===s.id&&e.type==='visit'),periods={}
 for(const e of vs){
 const h=+new Intl.DateTimeFormat('en-US',{hourCycle:'h23',timeZone:'Africa/Cairo',hour:'numeric'}).format(e.start),p=Math.floor(h/3)*3
 let k=periods[p]??={n:0,y:0,p};k.n++;if(['بيع','تحصيل'].includes(e.result))k.y++
 }
 const b=Object.values(periods).filter(b=>b.n>=3&&b.y>=2).sort((a,b)=>(b.y+1)/(b.n+2)-(a.y+1)/(a.n+2)||b.y-a.y)[0]
 return b?`أفضل وقت ${b.p}:00 – ${b.p+3}:00 · ${b.y} من ${b.n} زيارة ناجحة`:'لسه مفيش زيارات كفاية لترشيح موعد'
}
const hasPin=s=>!!s&&Number.isFinite(+s.lat)&&Number.isFinite(+s.lng)&&Math.abs(+s.lat)<86&&Math.abs(+s.lng)<180&&(+s.lat!==0||+s.lng!==0)
let currentLine=null, draft=null, savingLines=false
const lineOwner=()=>manager?agent:db.id
const lineKey=id=>'lines.'+id
function savedLines(id){
 if(demo)return db.previewLines?.[id]||[]
 if(db.lines)return db.lines.find(r=>r.agent===id)?.groups??load(lineKey(id),[])
 return load(lineKey(id),[])
}
function visibleLines(id){
 const valid=new Set(db.shops.filter(s=>s.agent===id).map(s=>s.id))
 return savedLines(id).map(g=>({...g,ids:g.ids.filter(k=>valid.delete(k))}))
}
function activeLine(){
 if(!manager&&tab==='home')return {ids:dailyIds(),name:'خط النهارده'}
 if(!currentLine||currentLine.owner!==lineOwner())return null
 return visibleLines(currentLine.owner).find(g=>g.key===currentLine.key&&g.ids.length)
}
function splitLines(shops,limit,radius){
 // Start on the western edge. Keep each stop within the seed's radius.
 const left=new Set([...shops].sort((a,b)=>a.lng-b.lng||a.lat-b.lat||a.id.localeCompare(b.id)))
 const groups=[]
 while(left.size){
  let seed=left.values().next().value,at=seed,ids=[]
  const candidates=[...left].filter(s=>dist(seed,s)<=radius)
  while(candidates.length&&ids.length<limit){
   let j=0
   for(let i=1;i<candidates.length;i++)if(dist(at,candidates[i])<dist(at,candidates[j]))j=i
   at=candidates.splice(j,1)[0];left.delete(at);ids.push(at.id)
  }
  groups.push({key:uid(),name:('خط '+(groups.length+1)+' · '+(seed.area||seed.name)).slice(0,60),ids})
 }
 return groups
}
function lineMenu(id=lineOwner()){
 if(!id)return sheet('اختر المندوب',stack(db.team.filter(t=>t.active).map(t=>btn('lineAgent:'+t.id,t.name,'UserRound')).join('')))
 const groups=visibleLines(id)
 draft={id,groups,rev:db.lines?.find(r=>r.agent===id)?.rev||0}
 const all=db.shops.filter(s=>s.agent===id),used=new Set(groups.flatMap(g=>g.ids))
 const waiting=all.filter(s=>hasPin(s)&&!used.has(s.id)),missing=all.filter(s=>!hasPin(s)&&!used.has(s.id))
 const pending=(list,title,action,label)=>list.length?'<details class="box"><summary>'+title+' · '+list.length+'</summary>'+list.map(s=>'<div class="between">'+esc(s.name)+btn(action+':'+s.id,label,'','text')+'</div>').join('')+'</details>':''
 sheet('خطوط السير',stack('<b>'+esc(staff(id)?.name)+'</b>'+stats([[groups.length,'خطوط'],[used.size,'موزّع'],[waiting.length,'بدون خط']])+
 txt(demo?'تجربة مؤقتة':db.lines?'الخطوط مشتركة مع المندوب. يلزم اتصال لحفظ التعديلات.':'الحفظ على هذا الجهاز فقط حتى تحديث الخادم.')+
 (db.lines&&!draft.rev&&groups.length?btn('lineUpload','مزامنة الخطوط المحلية','CloudCheck','flat'):'')+
 btn('lineSetup',groups.length?'إعادة تقسيم الخطوط':'توزيع تلقائي حسب الموقع','Route','primary')+
 btn('lineNew','خط جديد','Plus')+
 groups.map((g,i)=>card('<div class="between"><b>'+esc(g.name)+'</b>'+tag(g.ids.length+' زيارة')+'</div><div class="actions">'+(g.ids.length?btn('lineOpen:'+i,manager?'عرض الخط':'ضم لليوم','Map','flat'):'')+btn('lineEdit:'+i,'تعديل','PenLine')+'</div>')).join('')+
 pending(waiting,'في انتظار التوزيع','lineMove','توزيع')+pending(missing,'بدون موقع وبدون خط','lineMove','إضافة للخط')))
}
function lineSetup(){
 sheet('التوزيع التلقائي',stack(txt('يشمل العملاء الفعليين والمحتملين أصحاب المواقع المحددة. المسافات تقريبية بخط مستقيم.')+
 '<label>أقصى عدد زيارات في الخط<input id="lineLimit" type="number" min="1" max="100" value="15"></label><label>أقصى بُعد عن أول عميل بالكيلومتر<input id="lineRadius" type="number" min="0.1" max="500" step="0.1" value="10"></label>'+
 btn('linePreview','معاينة التوزيع','Map','primary')+btn('lineBack','رجوع')))
}
function previewLines(){
 const n=+$('#lineLimit').value,r=+$('#lineRadius').value
 if(!Number.isInteger(n)||n<1||n>100||r<0.1||r>500)return toast('اختر من ١ إلى ١٠٠ زيارة ومسافة من ٠٫١ إلى ٥٠٠ كم')
 draft.proposal=splitLines(db.shops.filter(s=>s.agent===draft.id&&hasPin(s)),n,r*1000)
 if(!draft.proposal.length)return toast('حدد مواقع العملاء أولًا')
 sheet('معاينة الخطوط',stack(txt('عدد الخطوط '+draft.proposal.length+(draft.groups.length?' · الحفظ يستبدل التقسيم السابق والنقل اليدوي.':''))+
 draft.proposal.map(g=>'<details class="box"><summary>'+esc(g.name)+' · '+g.ids.length+'</summary>'+g.ids.map(k=>txt(shop(k)?.name)).join('')+'</details>').join('')+
 btn('lineAccept','حفظ التوزيع','CircleCheck','primary')+btn('lineSetup','تعديل التقسيم')))
}
function moveDialog(s){
 if(!s)return toast('العميل غير متاح')
 const groups=visibleLines(s.agent),old=groups.find(g=>g.ids.includes(s.id))
 draft={id:s.agent,groups,rev:db.lines?.find(r=>r.agent===s.agent)?.rev||0,shop:s.id}
 sheet('نقل العميل',stack('<b>'+esc(s.name)+'</b>'+txt('الخط الحالي · '+(old?.name||'غير موزع'))+
 '<label>الخط الجديد<select id="lineTarget">'+groups.map((g,i)=>g===old?'':'<option value="'+i+'">'+esc(g.name)+' · '+g.ids.length+'</option>').join('')+'<option value="new">إنشاء خط جديد</option></select></label>'+
 '<label id="newLabel" '+(groups.length>Number(!!old)?'hidden':'')+'>اسم الخط الجديد<input maxlength="60" id="newTitle"></label>'+
 txt('هيتحدد ترتيب العميل حسب موقعه داخل الخط الجديد. المندوب هيفضل زي ما هو.')+btn('lineApply','تأكيد النقل','Route','primary')+btn('lineBack','إلغاء')))
}
function addGroup(groups,name){
 name=name.trim()
 if(!name||groups.some(g=>norm(g.name)===norm(name)))throw Error('اكتب اسم خط مميز')
 groups.push({key:uid(),name,ids:[]})
 return groups.at(-1)
}
async function commitLines(groups){
 if(savingLines)return
 const {id,rev}=draft
 savingLines=true
 try{
 if(demo)(db.previewLines??={})[id]=groups
 else if(db.lines){
  if(!online||queue.length)return toast('زامن العملاء قبل حفظ الخطوط')
  const result=await api({op:'lines',agent:id,groups,rev})
  const latest=db.lines.find(l=>l.agent===id)
  if(!latest||latest.rev<=result.rev)db.lines=[...db.lines.filter(l=>l.agent!==id),{agent:id,groups,rev:result.rev}]
  save('state',db);localStorage.removeItem('msr.web.v1.'+lineKey(id))
 }else if(!save(lineKey(id),groups))return
 optimized=null;selected='';close();tab='home';render();lineMenu(id);toast('تم حفظ الخطوط')
 }catch(e){if(e.status===409){close();await sync();lineMenu(id)}throw e}
 finally{savingLines=false}
}
async function lineAction(a,id){
 const i=Number(id),groups=draft?.groups.map(g=>({...g,ids:[...g.ids]})),g=groups?.[i]
 switch(a){
 case 'lines':return lineMenu()
 case 'lineAgent':agent=id;selected='';currentLine=optimized=null;render();return lineMenu(id)
 case 'lineBack':return lineMenu(draft.id)
 case 'lineSetup':return lineSetup()
 case 'linePreview':return previewLines()
 case 'lineUpload':return commitLines(groups)
 case 'lineAccept':return commitLines(draft.proposal)
 case 'lineNew':case 'lineEdit':
 return sheet('بيانات الخط',stack('<label>اسم الخط<input id="lineName" maxlength="60" value="'+esc(g?.name||'')+'"></label>'+btn('lineSave:'+(id??'new'),'حفظ','','primary')+(g&&!g.ids.length?btn('lineDelete:'+i,'حذف الخط الفارغ','','danger'):'')+btn('lineBack','رجوع')))
 case 'lineSave':{
 const name=$('#lineName').value.trim()
 if(g){if(!name||groups.some(x=>x!==g&&norm(x.name)===norm(name)))return toast('اكتب اسم خط مميز');g.name=name}
 else addGroup(groups,name)
 return commitLines(groups)}
 case 'lineDelete':if(!g.ids.length)return commitLines(groups.filter(x=>x!==g));break
 case 'lineMove':return moveDialog(shop(id))
 case 'lineApply':{
 const target=$('#lineTarget').value
 const dest=target==='new'?addGroup(groups,$('#newTitle').value):groups[+target]
 for(const group of groups)group.ids=group.ids.filter(k=>k!==draft.shop)
 dest.ids.push(draft.shop);return commitLines(groups)}
 case 'lineOpen':if(!manager)return commitDay([...dailyIds(),...g.ids]);if(manager)agent=draft.id;currentLine={key:g.key,owner:draft.id};break
 case 'lineClear':currentLine=null;break
 }
 optimized=null;selected='';close();tab='home';render()
}
function linePanel(g,list){
 const todo=list.filter(s=>!seen(s)),unlocated=g.ids.map(shop).filter(s=>s&&!hasPin(s)),distance=todo.slice(1).reduce((sum,s,i)=>sum+dist(todo[i],s),0)
 return card('<div class="between"><b>'+esc(g.name)+'</b>'+btn('lineClear','كل العملاء','','text')+'</div>'+
 stats([[g.ids.length,'إجمالي العملاء'],[todo.length,'متبقي بموقع'],[list.length-todo.length,'تمت'],[unlocated.length,'بدون موقع'],[(distance/1000).toFixed(1),'كم تقديري']])+
 txt('المسافة المباشرة بين المحطات المتبقية. الأرقام على الخريطة توضح ترتيب الزيارة.')+btn('startPoint','اختيار نقطة البداية','MapPin','outline')+btn('fuelEstimate','تكلفة البنزين التقديرية','Route','outline')+
 (todo.length?btn('path','الملاحة لأول ٤ محطات','Navigation','primary'):tag(unlocated.length?'حدد المواقع أولًا':'اكتملت زيارات اليوم'))+
 list.map((s,i)=>'<div class="stopLine"><strong>'+(seen(s)?'✓':i+1)+'</strong><button class="text" data-do="detail:'+esc(s.id)+'">'+esc(s.name)+'</button>'+btn('lineMove:'+s.id,'نقل','','outline')+'<small>'+esc((i&&!seen(s)?met(dist(list[i-1],s))+' · ':'')+addr(s))+'</small></div>').join('')+(unlocated.length?'<h3>عملاء الخط بدون إحداثيات ('+unlocated.length+')</h3>'+unlocated.map(s=>'<div class="stopLine"><strong>؟</strong>'+btn('detail:'+s.id,s.name,'','text')+btn('edit:'+s.id,'حدد الموقع','MapPin')+btn('lineMove:'+s.id,'نقل')+'<small>'+esc(addr(s))+'</small></div>').join(''):''))
}

function nearestStops(origin,stops){
 const pending=stops.slice(),out=[]
 let at=origin
 while(pending.length){
  let j=0,best=dist(at,pending[0])
  for(let i=1;i<pending.length;i++){
   const d=dist(at,pending[i])
   if(d<best){j=i;best=d}
  }
  at=pending.splice(j,1)[0];out.push(at)
 }
 return out
}
const orderKey=()=>dailyKey()+'.order'
function savedOrder(ids){
 const v=load(orderKey(),null)
 return v?.date===cairoDay(now())&&JSON.stringify(v.plan)===JSON.stringify(ids)?v:null
}
async function sortFromHere(b){
 const owner=db.id,date=cairoDay(now()),plan=dailyIds(),label=b.innerHTML
 b.disabled=true;b.textContent='جاري تحديد موقعك…'
 try{
  const p=await gpsOnce()
  if(!b.isConnected||db?.id!==owner||manager||tab!=='home'||date!==cairoDay(now())||JSON.stringify(plan)!==JSON.stringify(dailyIds()))return
  if(!hasPin(p))return toast('فعّل الموقع واسمح للمتصفح باستخدامه ثم حاول تاني')
  const todo=plan.map(shop).filter(s=>s&&!seen(s)),stops=todo.filter(hasPin)
  if(!stops.length)return toast('لا توجد محطات متبقية بموقع محدد')
  const order=nearestStops(p,stops)
  const sorted={date,plan,ids:order.map(s=>s.id)}
  geo=p;optimized=sorted;selected=order[0].id
  const stored=save(orderKey(),sorted)
  render()
  if(stored)toast('تم ترتيب '+order.length+' محطة'+(todo.length>order.length?' · بدون موقع في الآخر':''))
 }finally{b.disabled=false;b.innerHTML=label}
}
function route(){
 const line=activeLine()
 if(line){
 const ids=new Set(line.ids),pending=assigned().filter(s=>ids.has(s.id)&&hasPin(s)&&!seen(s)),done=assigned().filter(s=>ids.has(s.id)&&hasPin(s)&&seen(s))
 const start=line.start||locationOf()||done.at(-1)||line.ids.map(shop).find(hasPin)||pending[0]
 const preferred=optimized?.plan?(!manager&&tab==="home"&&optimized.date===cairoDay(now())&&JSON.stringify(optimized.plan)===JSON.stringify(line.ids)?optimized:null):optimized
 const order=preferred||(!manager&&tab==='home'?savedOrder(line.ids):null)
 const ordered=nearestStops(start,pending)
 if(order){const rank=new Map(order.ids.map((k,i)=>[k,i]));ordered.sort((a,b)=>(rank.get(a.id)??Infinity)-(rank.get(b.id)??Infinity))}
 return ordered.concat(done)
 }
 if(manager)return assigned().filter(hasPin);let all=assigned().filter(hasPin).filter(s=>s.kind!=='lead'||plan.includes(s.id)||session?.id===s.id),unvisited=all.filter(s=>!seen(s)),done=all.filter(s=>seen(s)),at=locationOf()||done.at(-1)||unvisited[0],order=[]
 while(unvisited.length){let nearest=unvisited.reduce((a,b)=>dist(a,at)<=dist(b,at)?a:b);order.push(nearest);at=nearest;unvisited.splice(unvisited.indexOf(nearest),1)}
 if(optimized){const rank=new Map(optimized.ids.map((x,i)=>[x,i]));order.sort((a,b)=>(rank.get(a.id)??999)-(rank.get(b.id)??999))}
 return [...order,...done]
}
function addr(s){if(s.address?.includes(s.area))return s.address;return [s.area,s.address].filter(Boolean).filter((x,i,a)=>a.indexOf(x)===i).join(' · ')}
function kind(s){return (s.kind==='lead'?tag('محتمل','gold'):tag('عميل'))+(!hasPin(s)?tag('الموقع غير محدد','grey'):'')}
function row(s,action='detail',extra=''){
 return `<button class="cell customerRow" data-do="${action}:${s.id}"><span class="marker ${s.kind==='lead'?'new':''}">${ic(seen(s)?'CircleCheck':'Store')}</span><div class="grow"><div>${esc(s.name)}</div><small>${esc(extra||addr(s))}</small><span class="customerFlags">${seen(s)?tag('تمت'):kind(s)}</span></div>${ic('ChevronLeft')}</button>`
}
function blank(t,u,action='add',label='إضافة عميل'){return `<div class="empty box">${ic('MapPinned')}<h3>${esc(t)}</h3>${txt(u)}${action?btn(action,label,'Plus','primary'):''}</div>`}
function selectTeam(){return admin()&&manager&&db.team.length>1?`<select aria-label="المندوب" id="areaSelect" class="sp"><option value="">كل الفريق</option>${db.team.map(t=>`<option value="${t.id}" ${t.id===agent?'selected':''}>${esc(t.name)}</option>`)}</select>`:''}
function title(t,action=''){return `<div class="title"><h2>${t}</h2>${action}</div>`}
function stats(data){return `<div class="stats">${data.map(([v,t])=>`<div><strong>${v}</strong><small>${t}</small></div>`).join('')}</div>`}
function eventRow(e){
 const t=e.type==='visit',s=shop(e.shop)
 return `<button class="cell" data-do="${t?'proof:'+e.id:'detail:'+e.shop}"><span class="marker ${t&&e.check!=='متطابق'?'new':''}">${ic(t?'ClipboardCheck':'MessageCircle')}</span><div class="grow">${esc(s?.name||e.shop_name||'عميل')}<small>${esc(staff(e.agent)?.name||'المندوب')} · ${clock(e.time)} · ${date(e.time)}</small><small>${esc(t?e.check+(e.dist!=null?' · '+met(e.dist):'')+' · '+clock(e.start)+'–'+clock(e.time)+' · '+Math.max(1,Math.round((e.time-e.start)/60000))+' د':e.type==='open'?'تم فتح المحادثة':'أكّد المندوب الإرسال')}</small>${e.note?`<small>${esc(e.note)}</small>`:''}</div>${tag(t?e.result:'واتساب',t&&e.check!=='متطابق'?'gold':'')}</button>`
}


function visitsPage(){
 if(!manager)return weekLog()
 const day=cairoDay(now()),min=cairoDay(now()-6*dayMs());
 const rows=db.events.filter(e=>e.type==='visit'&&cairoDay(e.time)===logDay&&(!agent||agent===e.agent)).sort((a,b)=>b.time-a.time)
 const ok=rows.filter(e=>e.check==='متطابق').length,outside=rows.filter(e=>e.check==='خارج النطاق').length;
 return selectTeam()+card('<h2>متابعة زيارات المناديب</h2><label>التاريخ<input id="logDay" type="date" min="'+min+'" max="'+day+'" value="'+esc(logDay)+'"></label>'+stats([[rows.length,'إجمالي'],[ok,'داخل النطاق'],[outside,'خارج النطاق'],[rows.length-ok-outside,'تحتاج مراجعة']])+txt('اضغط على أي زيارة لعرض مكان البداية والنهاية والوقت والمدة. الاحتفاظ ٧ أيام فقط.'))+(rows.length?'<div class="box list">'+rows.map(e=>eventRow(e)).join('')+'</div>':blank('لا توجد زيارات في هذا اليوم','غيّر التاريخ أو المندوب.',''))
}
function dayMs(){return 86400000}
function startPoint(){
 const g=activeLine();if(!g)return toast('اختر خط السير أولًا');
 sheet('نقطة بداية خط السير',stack(txt('اختر موقعك الحالي أو أحد العملاء أو اكتب الإحداثيات ثم احفظ. ترتيب الخط يبدأ من النقطة دي.')+btn('startHere','موقعي الحالي','LocateFixed','primary')+'<label>ابدأ من عميل<select id="startCustomer">'+g.ids.filter(k=>hasPin(shop(k))).map(k=>'<option value="'+esc(k)+'">'+esc(shop(k)?.name||k)+'</option>').join('')+'</select></label>'+btn('startCustomer','حفظ العميل كنقطة البداية')+'<div class="grid">'+inp('startLat','خط العرض',g.start?.lat??'')+inp('startLng','خط الطول',g.start?.lng??'')+'</div>'+btn('startCoords','حفظ الإحداثيات')+btn('startReset','الترتيب التلقائي')))
}
async function saveStart(p){
 const g=activeLine();if(!g)return toast('اختر خط السير');
 if(p&&!hasPin(p))return toast('راجع إحداثيات نقطة البداية');
 const groups=visibleLines(currentLine.owner).map(x=>({...x}));const target=groups.find(x=>x.key===g.key);
 if(p)target.start={lat:+p.lat,lng:+p.lng};else delete target.start;
 draft={id:currentLine.owner,rev:db.lines?.find(x=>x.agent===currentLine.owner)?.rev||0,groups};
 await commitLines(groups);
}
async function estimateFuel(){
 const stops=route().filter(hasPin),g=activeLine(),start=g?.start||geo||stops[0];
 if(!stops.length||!start)return toast('اختر خط سير فيه عملاء محددي الموقع');
 const pts=[start,...stops],direct=pts.slice(1).reduce((sum,p,i)=>sum+dist(pts[i],p),0)/1000;
 let km=direct,returnKm=dist(stops.at(-1),start)/1000,method='مسافة مباشرة تقريبية وليست طرق قيادة';
 if(!demo&&pts.length<=40){try{const m=(await api({op:'roads',points:pts})).matrix;if(!m||m.some(r=>r.some(x=>!Number.isFinite(x))))throw Error();km=pts.slice(1).reduce((sum,p,i)=>sum+m[i][i+1],0)/1000;returnKm=m.at(-1)[0]/1000;method='مسافة تقديرية حسب الطرق'}catch{}}
 const pref=load('fuelEstimate',{});sheet('تقدير تكلفة بنزين اليوم',stack(txt(method)+'<label>المسافة كيلومتر<input id="estimateKm" type="number" min="0" step="0.1" value="'+km.toFixed(1)+'"></label><label><input type="checkbox" id="estimateReturn"> إضافة العودة لنقطة البداية ('+returnKm.toFixed(1)+' كم)</label><input type="hidden" id="returnKm" value="'+returnKm.toFixed(1)+'"><label>استهلاك السيارة (لتر لكل ١٠٠ كم)<input id="estimateRate" type="number" min="0.1" step="0.1" value="'+esc(pref.rate||'')+'"></label><label>سعر لتر البنزين بالجنيه<input id="estimatePrice" type="number" min="0" step="0.01" value="'+esc(pref.price||'')+'"></label>'+btn('fuelCalc','احسب التكلفة','Route','primary')+'<div id="fuelEstimateResult"></div>'))
}
function calcFuel(){
 const km=Number($('#estimateKm').value)+($('#estimateReturn').checked?Number($('#returnKm').value):0),rate=Number($('#estimateRate').value),price=Number($('#estimatePrice').value);
 if(!Number.isFinite(km)||km<0||rate<=0||price<=0)return toast('راجع المسافة واستهلاك السيارة وسعر اللتر');
 const l=km*rate/100;save('fuelEstimate',{rate,price});$('#fuelEstimateResult').innerHTML=stats([[km.toFixed(1),'كم'],[l.toFixed(2),'لتر'],[(l*price).toFixed(2),'جنيه']])+txt('تكلفة تقديرية، قد تختلف حسب الزحام والتحميل.');
}
let weekPick='',editDay=null,shownDate=cairoDay(now())
const dailyKey=()=> 'daily.'+(demo?'demo.':'')+db.id
function dailyIds(){
 const v=load(dailyKey(),{}),valid=new Set(assigned().map(s=>s.id))
 return v.date===cairoDay(now())?v.ids.filter(k=>valid.delete(k)):[]
}
function commitDay(ids){
 localStorage.removeItem('msr.web.v1.'+orderKey())
 if(!save(dailyKey(),{date:cairoDay(now()),ids:[...new Set(ids)],pending:!demo,stamp:now()}))return
 currentLine=optimized=null;selected='';tab='home';close();render();if(!demo&&online)void sync()
}
function dayEditor(){
 const groups=visibleLines(db.id)
 editDay={date:cairoDay(now()),user:db.id,ids:new Set(dailyIds()),groups}
 sheet('خط النهارده','<div class="stack"><select id="whole" aria-label="إضافة خط"><option value="">+ إضافة خط كامل</option>'+groups.map((g,i)=>'<option value="'+i+'">'+esc(g.name)+' ('+g.ids.length+')</option>').join('')+'</select><div class="between">'+btn('clearDay','تفريغ','','text')+btn('saveDay','حفظ','Check','primary')+'</div><input id="seekDay" placeholder="اسم العميل أو المنطقة أو الرقم"><div class="between"><select id="whichLine" aria-label="تصفية الخط"><option value="">كل الخطوط</option><option value="picked">المختارون</option>'+groups.map((g,i)=>'<option value="'+i+'">'+esc(g.name)+'</option>').join('')+'</select>'+btn('dayNear','الأقرب','LocateFixed')+'</div><div id="pickRows"></div></div>','daily')
 $('#seekDay').oninput=pickRows;$('#whichLine').onchange=pickRows
 $('#whole').onchange=e=>{if(e.target.value==='')return;groups[+e.target.value].ids.forEach(k=>editDay.ids.add(k));e.target.value='';pickRows()}
 pickRows()
}
function pickRows(){
 const {ids,groups}=editDay,q=norm(digits($('#seekDay').value)),v=$('#whichLine').value,by=new Map(),at=geo||staff(db.id)?.position
 groups.forEach((g,i)=>g.ids.forEach(k=>by.set(k,i)))
 const range=s=>at&&hasPin(s)?dist(s,at):Infinity
 const list=assigned().filter(s=>(!v||(v==='picked'?ids.has(s.id):by.get(s.id)===+v))&&norm(digits([s.name,s.phone,addr(s)].join(' '))).includes(q)).sort((a,b)=>range(a)-range(b))
 $('#pickRows').innerHTML=list.map(s=>'<label class="pickOne"><input type="checkbox" value="'+esc(s.id)+'" '+(ids.has(s.id)?'checked':'')+'><span>'+esc(s.name)+'<small>'+esc([groups[by.get(s.id)]?.name,addr(s),met(range(s)),seen(s)?'تمت الزيارة':''].filter(Boolean).join(' · '))+'</small></span></label>').join('')||txt('لا يوجد عملاء')
 const count=()=>{$('[data-do="saveDay"]').textContent='حفظ ('+ids.size+')'}
 $('#pickRows').onchange=e=>{let b=e.target;ids[b.checked?'add':'delete'](b.value);count();if(v==='picked')pickRows()}
 count()
}
function weekLog(){
 const base=Date.parse(cairoDay(now())+'T12:00:00Z')
 const dates=Array.from({length:7},(_,i)=>base-i*86400000)
 const events=db.events.filter(e=>e.agent===db.id&&e.type==='visit').sort((a,b)=>b.time-a.time)
 const days=dates.map(t=>({t,key:cairoDay(t),rows:events.filter(e=>cairoDay(e.time)===cairoDay(t))}))
 const picked=days.find(d=>d.key===weekPick)||days[1]
 return title('تمت زيارتهم',tag(days.reduce((a,d)=>a+d.rows.length,0)+' زيارة خلال ٧ أيام'))+'<div class="week">'+days.map((d,i)=>btn('weekday:'+d.key,eg(d.t,{weekday:'long'})+' · '+d.rows.length,'',picked===d?'primary':'outline')).join('')+'</div>'+title((picked===days[1]?'أمس · ':picked===days[0]?'اليوم · ':'')+date(picked.t))+(picked.rows.length?'<div class="box list">'+picked.rows.map(eventRow).join('')+'</div>':card('لا توجد زيارات'))
}
function repHome(){
 const ids=dailyIds(),all=ids.map(shop),list=route(),todo=[...list.filter(s=>!seen(s)),...all.filter(s=>!hasPin(s)&&!seen(s))],done=all.filter(seen)
 const focus=shop(session?.id)||todo[0]
 return '<div class="dayTop">'+btn('daily','خط النهارده','Route','primary')+btn('log','تمت زيارتهم','History','outline')+'</div>'+
 (ids.length?'<div class="meter"><div class="between"><b>متبقي '+todo.length+'</b><span>'+done.length+' من '+ids.length+'</span></div><progress max="'+ids.length+'" value="'+done.length+'"></progress></div>':'')+
 (list.some(s=>!seen(s))?btn('sortHere','ترتيب من موقعي','LocateFixed','flat w'):'')+
 (focus?title(session?'زيارة جارية':'المحطة التالية',geo&&hasPin(focus)?tag(met(dist(geo,focus))):'')+'<div class="box">'+row(focus)+'<div class="actions">'+contact(focus)+visitBtn(focus)+'</div></div>':card(ids.length?'اكتملت زيارات اليوم':'لم يتم اختيار خط اليوم'))+
 (list.length?'<div class="mapbox"><div id="geo"></div><div class="maptools">'+btn('locate','موقعي','LocateFixed','')+(list.some(s=>!seen(s))?btn('path','الملاحة','Navigation',''):'')+'</div></div>':'')+
 (todo.some(s=>s!==focus)?title('باقي المحطات')+'<div class="box list">'+todo.filter(s=>s!==focus).map((s,i)=>row(s,'detail',(i+(focus===todo[0]?2:1))+' · '+addr(s))).join('')+'</div>':'')+
 (done.length?'<details class="box"><summary>تمت الزيارة ('+done.length+')</summary>'+done.map(s=>row(s)).join('')+'</details>':'')
}
function rollover(){
 if(shownDate===cairoDay(now()))return
 shownDate=cairoDay(now());weekPick='';optimized=currentLine=null;plan=[]
 if(activeSheet==='daily')close()
 if(db&&ready&&!activeSheet)render()
}
setInterval(rollover,15000);document.addEventListener('visibilitychange',rollover)

function home(){
 if(!manager)return repHome()
 const line=activeLine(),list=route(),all=line?assigned().filter(s=>line.ids.includes(s.id)):assigned(),leads=all.filter(s=>s.kind==='lead'),done=all.filter(seen),today=db.events.filter(e=>e.type==='visit'&&date(e.time)===date(now())&&(!agent||e.agent===agent)),focus=all.find(s=>s.id===(session?.id||selected)&&(!line||!seen(s)))||list[0]||leads[0]
 selected=focus?.id||''
 let html=selectTeam()+btn('lines',line?'تغيير خط السير':'خطوط السير','Route','primary w sp')+stats(manager?[[all.filter(s=>s.kind==='client').length,'عميل فعلي'],[today.length,'زيارات اليوم'],[leads.length,'فرصة جديدة']]:[[list.filter(s=>!seen(s)).length,'متبقي'],[done.length,'تمت زيارته'],[leads.length,'فرص قريبة']])
 html+='<div class="actions sp">'+btn('fuelEstimate','تقدير بنزين اليوم','Route')+(!demo?btn('fuel','سجل البنزين','Route')+btn('reviews',admin()?'طلبات التعديل':'طلباتي','History'):'')+'</div>'
 html+=`<div class="mapbox"><div id="geo" aria-label="خريطة العملاء"></div><div class="maptools">${btn('near','اكتشف محلات','Radar','')}${btn('locate','موقعي','LocateFixed','')}</div><div class="leg"><span><b></b>عميل</span><span><b class="y"></b>محتمل</span><span><b class="g"></b>تمت الزيارة</span><span><b class="b"></b>المندوب</span></div></div>`
 if(line)html+=linePanel(line,list)
 if(!all.length)html+=blank('أضف أول محل على الخريطة','اكتب اسمه وحدد مكانه أو استخدم موقعك الحالي.')
 if(manager){
  html+=title('متابعة الفريق',btn('team','إدارة الفريق','Users','text'))+`<div class="box list">${db.team.filter(t=>t.active&&(!agent||agent===t.id)).map(t=>`<button class="cell" data-do="track:${t.id}"><span class="marker">${ic('UserRound')}</span><div class="grow">${esc(t.name)}<small>${db.events.find(e=>e.type==='visit'&&e.agent===t.id)?'آخر زيارة '+recent(db.events.find(e=>e.type==='visit'&&e.agent===t.id).time):'لا توجد زيارات مسجلة'}</small></div>${tag(today.filter(v=>v.agent===t.id).length+' زيارة','grey')}${ic('ChevronLeft')}</button>`).join('')}</div>`
  if(focus)html+=`<div class="box list">${row(focus,'detail','مسؤول المتابعة · '+(staff(focus.agent)?.name||''))}</div>`
  html+=title('آخر النشاط',btn('log','السجل','History','text'))+(db.events.length?`<div class="box list">${db.events.filter(e=>!agent||agent===e.agent).slice(0,4).map(eventRow).join('')}</div>`:txt('هنا هتظهر زيارات ورسائل الفريق.'))
 }else if(focus){
 html+=title(session?'زيارة جارية':seen(focus)?'تمت الزيارة':focus.kind==='lead'?'محل محتمل':'المحطة التالية',btn('add','إضافة محل','Plus','text'))+`<div class="box">${row(focus)}<div class="trace">${ic('Clock3')}${esc(best(focus))}</div><div class="actions sp">${contact(focus)}${visitBtn(focus)}</div></div>`
 html+=(!demo?btn('improve','تحسين ترتيب الزيارات حسب الطرق','Route','flat w')+txt(optimized?.text||'يُرسل مواقع حتى ٣٩ محطة إلى OSRM عند الطلب. بدون زحام لحظي.'):'')+(line?'':title('ترتيب الزيارات',btn('path','المسار · حتى ٤ محطات','Navigation','text'))+txt('ترتيب تقديري. افتح الملاحة لأول ٤ محطات، وبعد الزيارة افتح المسار التالي.')+`<div class="box list">${list.map((s,i)=>row(s,'choose',(i+1)+' · '+addr(s))).join('')}</div>`)
 }
 return html
}
function branches(){
 const areas=Object.create(null)
 for(const s of assigned()){const key=norm(s.area)||'none';let a=areas[key]??={name:s.area,all:0,clients:0,visited:0};a.all++;if(s.kind==='client')a.clients++;if(db.events.some(e=>e.type==='visit'&&e.shop===s.id&&now()-e.time<30*day&&e.check==='متطابق'))a.visited++}
 const sorted=Object.values(areas).sort((a,b)=>a.clients/a.all-b.clients/b.all||b.all-a.all)
 return selectTeam()+`<div class="box">${title('تغطية المناطق')}${txt('نسبة العملاء الفعليين من إجمالي المحلات المسجلة في كل منطقة. ترتيب الأقل تغطية أولًا.')}</div>`+(sorted.map(a=>`<div class="box"><div class="between"><h3>${esc(a.name)}</h3>${tag(Math.round(a.clients/a.all*100)+'٪',a.clients/a.all<0.5?'gold':'')}</div><div class="progress"><i style="width:${a.clients/a.all*100}%"></i></div><div class="between">${txt(a.clients+' فعلي · '+(a.all-a.clients)+' محتمل')}${txt(a.all+' محل')}</div><div class="line"></div>${txt('مواقع زيارات متطابقة خلال ٧ أيام · '+a.visited+' من '+a.all)}${btn('area:'+encodeURIComponent(a.name),'عرض محلات المنطقة','Store','text')}</div>`).join('')||blank('التغطية هتظهر هنا','أضف محلات فعلية ومحتملة بأسماء مناطق موحّدة.'))
}
function clients(){return btn('lines','خطوط السير','Route','flat w')+(activeLine()?card(esc(activeLine().name)+btn('lineClear','عرض كل العملاء','','text')):'')+`<div class="search">${ic('Search')}<input id="filter" placeholder="اسم العميل أو الرقم أو المنطقة" aria-label="البحث"></div>${selectTeam()}<div class="chips">${[['all','الكل'],['client','فعلي'],['lead','محتمل'],['later','لم تتم زيارته'],['unlocated','بدون موقع']].map(([a,t])=>btn('filter:'+a,t,'',filter===a?'active':'')).join('')}</div><div class="actions sp">${btn('add','إضافة عميل','Plus','primary')}${btn('near','محلات قريبة','Radar')}${manager?btn('import','استيراد','FileSpreadsheet'):''}</div><div id="results"></div>`}
function results(){let v=norm(digits($('#filter').value));let list=assigned().filter(s=>(!activeLine()||activeLine().ids.includes(s.id))&&(filter==='all'||filter===s.kind||filter==='later'&&!seen(s)||filter==='unlocated'&&!hasPin(s))&&norm([s.name,s.address,s.area,s.phone,s.phone?.replace(/^20/,'0')].join(' ')).includes(v));$('#results').innerHTML=list.length?`<div class="box list">${list.map(s=>row(s)).join('')}</div>`:blank('مفيش نتائج','غيّر البحث أو سجّل محل جديد.')}
function team(){
 return `<div class="box"><div class="between"><h2>فريق المبيعات</h2>${btn('member','إضافة مندوب','UserRoundPlus','flat')}</div>${txt('أضف حساب المندوب بالبريد وكلمة المرور. كل مندوب يشوف عملاءه فقط.')}</div>`+db.team.map(t=>`<div class="box"><div class="between"><h3>${esc(t.name)} ${t.id==='owner'?tag('المدير'):''}</h3>${tag(t.active?'نشط':'موقوف',t.active?'':'grey')}</div><div class="small wide">${esc(t.id==='owner'?'':t.mobile)}${t.email?' · '+esc(t.email):''}</div><div class="trace">${ic('Store')}${db.shops.filter(s=>s.agent===t.id).length} محل · ${t.position?'آخر موقع '+recent(t.stamp):'بدون مشاركة موقع'}</div><div class="actions sp">${t.id!=='owner'&&!demo?btn('rotate:'+t.id,t.email?'تغيير كلمة المرور':'تفعيل الإيميل','LockKeyhole'):''}${btn('track:'+t.id,'عرض الخط','Map','flat')}${t.id!=='owner'?btn('toggle:'+t.id,t.active?'إيقاف الحساب':'تفعيل الحساب','',t.active?'danger':'outline'):''}</div></div>`).join('')
}
function render(keep=false){
 if(!db)return
 if(!admin()){manager=false;agent='';if(tab==='team')tab='home'}
 if(map){oldMapView=keep?[map.getCenter(),map.getZoom()]:null;map.remove();map=null}
 const tabs=[['home',manager?'المتابعة':'اليوم','Map'],['clients','العملاء','Users'],['areas','التغطية','ChartNoAxesColumn'],['log','الزيارات','History'],...(manager?[['team','الفريق','BriefcaseBusiness']]:[])]
 const pending=queue.filter(b=>b.by===db.id).length,errors=faults.filter(x=>x.b.by===db.id).length
 let body=tab==='home'?home():tab==='clients'?clients():tab==='areas'?branches():tab==='team'&&manager?team():visitsPage()
 $('#view').innerHTML=`<header><div class="between"><div class="logo"><img src="./favicon.svg" alt="">مَسار<small>${manager?'المدير':'المندوب'}</small></div><div class="group">${btn('sync',demo?'تجربة':pending?pending+' معلّق':online?'متصل':'محلي',online?'CloudCheck':'CloudOff','status')}<button class="round" aria-label="إعدادات" data-do="options">${ic('Settings')}</button></div></div><div class="lead"><div><h1>${tab==='home'?(manager?'متابعة اليوم':'جولة اليوم'):tabs.find(v=>v[0]===tab)?.[1]||'السجل'}</h1><div class="small">${eg(now(),{weekday:'long',day:'numeric',month:'long'})} · ${esc(staff(db.id)?.name)}</div></div>${manager?btn('add','عميل جديد','Plus','light'):btn('shift',watch!==null?'إنهاء الوردية':'بدء الوردية',watch!==null?'Square':'Play','light')}</div></header>
 <main>${demo?`<div class="preview">بيانات تجريبية ${btn('mode',manager?'المندوب':'المدير','','text')}${btn('init','دخول الفريق','','text')}</div>`:''}
 ${!demo&&errors?`<div class="preview">${errors} سجلات تحتاج مراجعة${btn('sync','التفاصيل','','text')}</div>`:''}
 ${!demo&&!online?`<div class="preview">بدون اتصال · التغييرات محفوظة على الجهاز${btn('retry','مزامنة','','text')}</div>`:''}
 ${!demo&&admin()&&tab==='home'?`<div class="box between" style="padding:4px 13px">${txt(manager?'عرض كل المندوبين':'عملائي وزياراتي')}${btn('mode',manager?'وضع المندوب':'لوحة المدير','UserRound','text')}</div>`:''}
 ${body}</main><nav>${tabs.map(([a,t,i])=>btn(a,t,i,tab===a?'sel':'')).join('')}</nav>`
 if(tab==='clients')results()
 if(tab==='home'&&$('#geo'))draw()
 if(!keep)window.scrollTo(0,0)
}
function base(el){
 let m=L.map(el,{zoomAnimation:false,zoomControl:false,attributionControl:true,maxZoom:19,minZoom:3});m.attributionControl.setPrefix(false)
 L.control.zoom({position:'bottomleft'}).addTo(m)
 const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'<a href="https://www.openstreetmap.org/copyright" target="_blank">© OpenStreetMap</a>'}).addTo(m)
 let ok=false;tiles.on('tileload',()=>ok=true);tiles.on('tileerror',()=>{if(!ok&&el==='geo'&&$('#geo')&&!$('#tileHint'))$('#geo').insertAdjacentHTML('afterend','<div id="tileHint" class="small" style="text-align:center">الطرق غير متاحة حاليًا · المواقع تقريبية</div>')})
 tiles.on('load',()=>{if(ok)$('#tileHint')?.remove()})
 return m
}
function dot(m,s,cl,inner,label,fn){
 const marker=L.marker(pos(s),{title:label,alt:label,icon:L.divIcon({className:'point',iconSize:[34,34],iconAnchor:[16,32],html:`<div class="pin ${cl}"><i>${inner}</i></div>`})}).addTo(m)
 marker.bindTooltip(esc(label),{direction:'top',offset:[0,-30]});marker.on('click',fn);return marker
}
function draw(){
 if(!window.L){$('#geo').textContent='الخريطة غير متاحة';return}
 map=base('geo')
 let list=route().filter(s=>!seen(s)),points=[],me=locationOf()
 const line=activeLine()
 if(!manager&&!line?.ids.length)list=[];if((!manager||line)&&list.length){const chain=[...me?[me]:[],...list];if(chain.length>1)L.polyline(chain.map(pos),{color:'#007564',weight:3,dashArray:'7 8'}).addTo(map)}
 for(const s of line?list.filter(hasPin):assigned().filter(hasPin)){
 points.push(pos(s));dot(map,s,(s.id===selected?'on ':'')+(seen(s)?'ok':s.kind==='lead'?'new':''),seen(s)?ic('Check'):line?list.indexOf(s)+1:s.kind==='lead'?'+':manager?ic('Store'):list.indexOf(s)+1,s.name,()=>detail(s))
 }
 for(const t of manager?db.team.filter(m=>!agent||agent===m.id):[{name:'موقعي',position:geo,stamp:geo?.t}]){
  if(!t.position)continue;if(!line||!manager)points.push(pos(t.position));dot(map,t.position,'me',ic('UserRound'),t.name,()=>toast(t.name+' · '+recent(t.stamp)+' · دقة '+t.position.acc+' م'))
 }
 if(oldMapView){map.setView(...oldMapView);oldMapView=null}else if(points.length)map.fitBounds(points,{paddingTopLeft:[40,78],paddingBottomRight:[44,42],maxZoom:16});else map.setView([30.7915,30.998],13)
}
function contact(s){if(!own(s)&&!admin())return '';if(s.phone||demo)return btn('wa:'+s.id,demo?'واتساب':s.phone.replace(/^20/,'0'),'MessageCircle','flat contact');const shared=s.note?.match(/رقم مشترك مع سجل آخر: ([0-9]+)/)?.[1];return shared?linkOut('https://wa.me/'+phone(shared),'واتساب الرقم المشترك (راجع الفرع)'):''}
function visitBtn(s){return !own(s)?'':!hasPin(s)?btn('edit:'+s.id,'حدد الموقع أولًا','MapPin','outline'):btn('visit:'+s.id,session?.id===s.id?'إنهاء الزيارة':'بدء الزيارة',session?.id===s.id?'CircleCheck':'MapPin','primary')}
function maps(s){if(!hasPin(s)&&s.source?.startsWith('gplace:'))return linkOut('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(s.name+' '+s.area)+'&query_place_id='+encodeURIComponent(s.source.slice(7)),'فتح المحل في جوجل');if(!hasPin(s))return linkOut('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent([s.name,s.address,s.area,'مصر'].filter(Boolean).join('، ')),'بحث عن الموقع');return `<a class="outline" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}">${ic('Navigation')} الاتجاهات</a>`}
function detail(s){
 if(!s)return toast('العميل غير متاح')
 selected=s.id;const history=db.events.filter(e=>e.shop===s.id),wa=history.find(e=>e.type!=='visit')
 sheet(s.name,`<div class="stack"><div class="between">${kind(s)}${txt('المتابعة · '+(staff(s.agent)?.name||''))}</div><div class="row">${ic('MapPin')} <span class="tight">${esc(addr(s))} ${hasPin(s)?met(dist(s,locationOf())):'· الموقع غير محدد'}</span></div>
 <div class="actions">${contact(s)}${s.phone&&!demo?`<a class="outline" href="tel:+${s.phone}">${ic('Phone')}اتصال</a>`:''}${maps(s)}${hasPin(s)?pointLink(s,'عرض موقع العميل'):''}</div>
 ${wa?`<div class="note">${wa.type==='open'?'تم فتح المحادثة فقط':'المندوب أكّد الإرسال'} · ${recent(wa.time)} ${wa.type==='open'&&own(s)?btn('sent:'+s.id,'أكّد الإرسال','Check','text'):''}</div>`:''}
 ${visitBtn(s)}
 ${btn('lineMove:'+s.id,'نقل إلى خط سير','Route')}
 <div class="note">${ic('Clock3')} ${esc(best(s))}<br>${''}</div>
 ${s.note?`<div class="note">${esc(s.note)}</div>`:''}
 <div class="actions">${btn('edit:'+s.id,'تعديل'+(admin()?' وتكليف':''),'PenLine')}${hasPin(s)?btn('around:'+s.id,'محلات قريبة','Radar'):''}${!manager&&own(s)?btn('dayOne:'+s.id,dailyIds().includes(s.id)?'إزالة من اليوم':'ضم لليوم','Route','flat'):''}</div>
 ${!demo?btn('remove:'+s.id,admin()?'حذف العميل':'طلب حذف العميل','Trash2','danger'):''}<h3>آخر التعاملات</h3><div>${history.slice(0,6).map(eventRow).join('')||txt('لا توجد تعاملات بعد.')}</div></div>`,'detail')
}


function gpsOnce(){return new Promise(resolve=>{
 if(demo)return resolve(geo)
 if(!navigator.geolocation)return resolve(null)
 navigator.geolocation.getCurrentPosition(p=>resolve(read(p)),()=>resolve(null),{enableHighAccuracy:true,timeout:9000,maximumAge:0})
})}
function read(p){return {lat:p.coords.latitude,lng:p.coords.longitude,acc:Math.max(1,Math.round(p.coords.accuracy)),t:Math.round(p.timestamp)}}
function stop(clear=true){
 if(watch!==null&&watch!==-1)navigator.geolocation?.clearWatch(watch)
 watch=null;geo=null;lastPing=0
 if(clear&&!demo&&db){save('stop.'+db.id,true);api({op:'gps',pos:null}).then(()=>save('stop.'+db.id,false)).catch(()=>toast('سيتم إيقاف مشاركة الموقع عند الاتصال'))}
}
function shift(){
 if(watch!==null){stop(false);render(true);return toast('انتهت الوردية')}
 if(demo){watch=-1;geo=staff('owner').position;render();return toast('الوردية التجريبية بدأت')}
 if(!navigator.geolocation)return toast('الموقع غير متاح على الجهاز')
 sheet('بدء الوردية',`<div class="stack"><p>يتم تسجيل موقعك للتحقق فقط عند بداية ونهاية الزيارة، دون تتبع لحظي أثناء الوردية.</p>${txt('بنحتفظ ببيانات الزيارة وموقعها لمدة ٧ أيام.')}${btn('startGPS','تشغيل الموقع','LocateFixed','primary')}</div>`)
}
async function startGPS(){close();const p=await gpsOnce();if(!p)return toast('الموقع غير متاح. راجع إذن الموقع');watch=-1;geo=p;render(true);toast('بدأت الوردية؛ يتم التحقق من الموقع أثناء الزيارة فقط')}
async function visit(s){
 if(!hasPin(s))return toast('حدد موقع العميل أولًا')
 if(session&&session.id!==s.id){const pending=shop(session.id);if(pending&&now()-session.time<day){detail(pending);return toast('انهي الزيارة المفتوحة الأول')}session=null}
 if(session&&now()-session.time>=day)session=null
 if(!session){
  sheet('بدء زيارة '+s.name,`<div class="stack"><p>هنسجل موقعك عند بداية الزيارة ونهايتها لمدة أسبوع.</p>${txt('لو الدقة ضعيفة أو الموقع غير متاح هتتسجل للمراجعة.')}${btn('checkin:'+s.id,'سجّل الوصول','MapPinCheck','primary')}</div>`)
 }else{
  sheet('إنهاء زيارة '+s.name,`<form id="finish"><div class="note sp">من ${clock(session.time)} · ${session.a?met(dist(session.a,s))+' من المحل':'بدون موقع بداية'}</div><label>نتيجة الزيارة<select name="result" required><option value="">اختر النتيجة</option>${['بيع','تحصيل','متابعة','لا يوجد طلب','مغلق','المسؤول غائب'].map(v=>`<option>${v}</option>`).join('')}</select></label><label>ملاحظة اختيارية<textarea name="note" maxlength="400" rows="2"></textarea></label><button class="primary w">حفظ الزيارة</button></form>${btn('discardVisit','إلغاء تسجيل الزيارة','','text w')}`)
 }
}
async function checkin(s,b){
 if(!hasPin(s))return toast('حدد موقع العميل أولًا')
 b.disabled=true;b.textContent='تحديد الموقع…';let a=await gpsOnce()
 if(!b.isConnected)return
 if(demo)a={...geo,t:now(),lat:s.lat+.0001,lng:s.lng}
 let confirmed=null;if(!demo&&online){try{confirmed=await api({op:'checkin',shop:s.id,a})}catch{toast('تعذر تثبيت الوصول على الخادم؛ الزيارة للمراجعة')}}
 session={id:s.id,a:confirmed?.a??a,time:confirmed?.start??now(),visit_key:confirmed?.visit_key};if(!demo)save('visit.'+db.id,session);selected=s.id;tab='home';close();render();toast('بدأت الزيارة · '+(a?'المسافة '+met(dist(a,s)):'الموقع غير متاح'))
}
async function finish(f){
 const s=shop(session.id);if(!s)return toast('تغير تكليف العميل')
 const data=Object.fromEntries(new FormData(f));let z=await gpsOnce()
 if(!f.isConnected)return
 if(demo)z={...session.a,t:now()}
 const a=session.a,d=a&&z?Math.max(dist(a,s),dist(z,s)):null,check=d===null?'غير مؤكد':Math.max(a.acc,z.acc)>35?'دقة ضعيفة':d>60?'خارج النطاق':(session.visit_key||demo)?'متطابق':'غير مؤكد'
 if(!enqueue({op:'event',type:'visit',id:uid(),shop:s.id,agent:db.id,start:session.time,time:now(),visit_key:session.visit_key,a,z,dist:d,check,...data}))return
 if(!demo)save('visit.'+db.id,null)
 session=null;selected='';close();render();toast('اتحفظت الزيارة · الموقع '+check)
}
function wa(s){
 sheet('واتساب · '+s.name,`<div class="stack"><textarea id="message" rows="4">${esc('صباح الخير، مع حضرتك '+staff(db.id).name+' بخصوص '+s.name+'. هكون في المنطقة النهارده، إيه أنسب وقت أعدّي عليكم؟')}</textarea>${txt('للعملاء الموافقين على التواصل. بعد الإرسال أكّد بنفسك عند الرجوع.')}${btn('openWA:'+s.id,demo?'محاكاة فتح واتساب':'فتح واتساب','MessageCircle','primary')}</div>`)
}
function waEvent(s,type){
 if(type==='open'&&!demo){const text=$('#message').value;const w=window.open('https://wa.me/'+phone(s.phone)+'?text='+encodeURIComponent(text),'_blank');if(!w)return toast('اسمح بفتح واتساب من المتصفح');w.opener=null}
 if(!enqueue({op:'event',type,id:uid(),shop:s.id,agent:db.id,time:now()}))return
 if(type==='open')sheet('تأكيد الرسالة',`<div class="stack">${txt('هل بعت الرسالة فعلًا إلى '+s.name+'؟')}${btn('sent:'+s.id,'أيوه، بعتها','Check','primary')}${btn('detail:'+s.id,'لسه')}</div>`)
 else{render(true);detail(s);toast('تم التأكيد يدويًا')}
}
function inp(k,t,v='',required=false,type='text'){return `<label>${t}<input name="${k}" type="${type}" maxlength="150" value="${esc(v)}" ${required?'required':''}></label>`}
function edit(s={},fromSpot=false){
 const old=!fromSpot&&s.id,can=true,p=[geo,shop(selected),...db.shops].find(hasPin)||{lat:30.793,lng:31.001}
 pick=hasPin(s)?{lat:s.lat,lng:s.lng}:null
 sheet(old?'تعديل العميل':'إضافة محل',`<form id="shopForm"><input type="hidden" name="id" value="${esc(old||'')}"><input type="hidden" name="source" value="${esc(s.source)}">${inp('name','اسم المحل',s.name,true)}
 <div class="grid">${inp('area','المنطقة',s.area||'',true)}<label>الحالة<select name="kind"><option value="client">عميل فعلي</option><option value="lead" ${s.kind==='lead'?'selected':''}>محتمل</option></select></label></div>
 ${inp('phone','رقم الموبايل',s.phone?.replace(/^20/,'0'),false,'tel')}${inp('address','العنوان بالتفصيل',s.address)}
 ${admin()?`<label>المندوب المسؤول<select name="agent">${db.team.filter(t=>t.active).map(t=>`<option value="${t.id}" ${(s.agent||agent||'owner')===t.id?'selected':''}>${esc(t.name)}</option>`).join('')}</select></label>`:''}
 ${!old?`<label>إضافة مباشرة لخط سير<select name="lineKey" id="shopLine"><option value="">بدون خط</option>${visibleLines(s.agent||agent||db.id).map(g=>'<option value="'+esc(g.key)+'" '+(currentLine?.key===g.key?'selected':'')+'>'+esc(g.name)+'</option>').join('')}</select></label>`:''}
 ${can?`<div class="between"><b>مكان المحل</b>${btn('myPin','تثبيت موقعي','LocateFixed','text')}</div>${txt('دوس على مكان المحل في الخريطة أو ثبّت موقعك وأنت عنده.')}${inp('searchPlace','اسم المكان أو إحداثيات من خرائط جوجل')}<div class="actions">${btn('findPin','بحث','Search')}${btn('googlePin','فتح جوجل')}</div><div id="suggestions" class="stack"></div><div id="picker"></div><div id="pinLabel" class="small"></div><div class="grid">${inp('lat','خط العرض',pick?.lat)}${inp('lng','خط الطول',pick?.lng)}</div>`:txt('الموقع المعتمد يغيّره المدير فقط')}
 ${inp('note','ملاحظة',s.note)}<button class="primary w">${old&&!admin()?'إرسال للمدير للموافقة':'حفظ'}</button></form>`,'shop')
 if(can&&window.L){
 picker=base('picker');picker.setView(pos(pick||p),pick?17:14)
 picker.on('click',e=>setPin(e.latlng));if(pick)setPin(pick)
 }
}
let pinLayer
function setPin(p){
 if(!$('#shopForm'))return
 pick={lat:Number(p.lat.toFixed(6)),lng:Number(p.lng.toFixed(6))}
 if(pinLayer)pinLayer.remove()
 if(picker){pinLayer=dot(picker,pick,'',ic('Store'),'المحل',()=>{});picker.panTo(pos(pick))}
 $('#shopForm').elements.lat.value=pick.lat;$('#shopForm').elements.lng.value=pick.lng
 $('#pinLabel').textContent='تم تحديد المكان'+(p.acc?' · الدقة '+p.acc+' م':'')
}
function duplicate(s,list=db.shops){
 return list.find(x=>s.id!==x.id&&((s.phone&&phone(s.phone)===phone(x.phone))||(s.source&&s.source===x.source)||(norm(s.name)===norm(x.name)&&(hasPin(s)&&hasPin(x)?dist(s,x)<55:norm(s.area)===norm(x.area)))))
}
async function saveShop(data){
 let old=shop(data.id)
 const s={...data,id:data.id||uid(),agent:data.agent||db.id,lat:+digits(data.lat??old?.lat),lng:+digits(data.lng??old?.lng),phone:phone(data.phone),op:'shop',rev:old?.rev||0}
 if(!hasPin(s)){if((!String(data.lat||'').trim()&&!String(data.lng||'').trim())&&(!old||!hasPin(old))){s.lat=0;s.lng=0;s.unlocated=true}else return toast('راجع الإحداثيات أو اترك الحقلين فارغين')}
 if(s.phone&&!/^\d{8,15}$/.test(s.phone))return toast('راجع رقم التليفون')
 const dup=duplicate(s);if(dup)return toast('المحل مسجل باسم '+dup.name+' · '+(staff(dup.agent)?.name||''))
 if(old&&!demo&&!admin()){if(db.v!==2)throw Error('حدّث خادم الشركة أولًا');await api(s);close();return toast('تم إرسال التعديل للمراجعة إذا تغيرت البيانات')}
 if(s.lineKey&&!old&&!demo){if(!online)return toast('الإضافة المباشرة للخط تحتاج اتصالًا');await api(s);close();await sync();selected=s.id;filter='all';tab='clients';render();return toast('تم حفظ العميل في خط السير')}
 if(!enqueue(s))return
 if(s.lineKey&&!old&&demo){const group=visibleLines(s.agent).find(g=>g.key===s.lineKey);if(group){group.ids.push(s.id);db.previewLines[s.agent]=visibleLines(s.agent).map(g=>g.key===group.key?group:g)}}
 close();selected=s.id;filter='all';tab='clients';agent='';render();toast(demo?'اتحفظ في التجربة فقط':'اتحفظ على الجهاز · '+(online?'جاري المزامنة':'في انتظار الاتصال'))
}
let center
function nearby(s){
 center=[s,locationOf(),map?.getCenter(),shop(selected),...assigned()].find(hasPin)
 if(!center)return sheet('البحث عن محلات',`<div class="stack">${txt('حدد موقعك أو سجّل أول محل للبحث بجواره.')}${btn('nearMe','بحث من موقعي','LocateFixed','primary')}${btn('add','إضافة محل','Plus')}</div>`)
 const prev=$('[name=activity]')?.value||''
 sheet('المحلات القريبة','<div class="stack"><input type="search" name="activity" maxlength="80" aria-label="المجال" placeholder="اكتب المجال" value="'+esc(prev)+'"><div class="between"><select id="range" aria-label="النطاق">'+[500,1000,1500,3000,5000,10000,20000,50000].map(r=>'<option value="'+r+'" '+(r===range?'selected':'')+'>'+met(r)+'</option>').join('')+'</select>'+btn('nearMe','موقعي','LocateFixed')+'</div>'+txt(center.name||[center.lat.toFixed(4),center.lng.toFixed(4)].join(' ، '))+btn(db.places?'places':'discover','بحث','Search','primary')+btn('external','Google Maps','','text')+'<div id="found"></div></div>','near')
 const input=$('[name=activity]')
 input.oninput=()=>{if(picker){picker.remove();picker=null}$('#found').innerHTML=''}
 input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('.sheet .primary').click()}}
}
function activityQuery(q,c){
 const aliases=[[/صيدلي|pharmac/i,'pharmacy'],[/موتوسيكل|موتسكل|دراجات نارية/,'motorcycle|motorcycle_repair'],[/بقال|سوبر ماركت/,'supermarket|convenience'],[/تجميل|عطور/,'cosmetics|beauty|perfumery'],[/مطعم|مطاعم/,'restaurant|fast_food'],[/ملابس/,'clothes'],[/قطع غيار/,'car_parts|motorcycle'],[/كهرباء|إنارة|انارة/,'lighting|electrical'],[/مخبز|مخابز/,'bakery'],[/عياد/,'clinic|doctors']]
 const tags=aliases.find(([re])=>re.test(q))?.[1]
 const word=q.replace(/[^\p{L}\p{N} ]/gu,' ').trim().replace(/ +/g,'.*')
 if(!word)throw Error('راجع اسم المجال')
 const at='nwr(around:'+range+','+c.lat.toFixed(5)+','+c.lng.toFixed(5)+')'
 return '[out:json][timeout:16];('+at+'[~"^(name|name:ar|name:en|shop|craft|office|amenity|healthcare|description)$"~"'+word+'",i];'+(tags?at+'[~"^(shop|craft|amenity|healthcare)$"~"^('+tags+')$"]["name"];':'')+');out center 180;'
}
async function discover(b){
 const f=$('#found'),c=center,q=queryName()
 if(demo){f.textContent='البحث متاح بعد تسجيل الدخول';return}
 b.disabled=true;f.textContent='جاري البحث…'
 try{
 const query=activityQuery(q,c)
 const res=await fetch('https://overpass-api.de/api/interpreter?data='+encodeURIComponent(query),{signal:AbortSignal.timeout(21000),credentials:'omit'})
 const data=await res.json();if(!f.isConnected||$('[name=activity]').value.trim()!==q)return
 spots=[]
 for(let e of data.elements){
  const t=e.tags,p=e.center||e,s={lat:p.lat,lng:p.lon,area:t['addr:suburb']||c.area||'',address:[t['addr:street'],t['addr:city']].filter(Boolean).join('، '),kind:'lead',name:t['name:ar']||t.name,source:e.type+'/'+e.id,phone:phone((t['contact:phone']||t.phone||'').split(';')[0])}
  if(!s.lat||!s.lng||!s.name||knownSpot(s)||knownSpot(s,spots))continue;spots.push(s)
 }
 spots.sort((a,b)=>dist(a,c)-dist(b,c))
 f.innerHTML=spots.map((s,i)=>`<button class="cell" data-do="spot:${i}"><span class="marker new">${ic('Plus')}</span><div class="grow">${esc(s.name)}${txt(met(dist(c,s))+' · '+s.address)}</div></button>${whatsapp(s.phone)}`).join('')||txt('لم نجد محلات جديدة في البيانات المتاحة. جرّب تغيير النشاط أو المكان.')
 showSpots()
 }catch{f.textContent='تعذّر تحميل نتائج الخريطة الآن. جرّب لاحقًا أو سجّل المحل يدويًا.'}finally{b.disabled=false}
}
function showSpots(){
 if(!spots.length||!$('#found')||!window.L)return
 $('#found').insertAdjacentHTML('afterbegin','<div id="picker"></div>');if(picker)picker.remove()
 picker=base('picker');picker.fitBounds([pos(center),...spots.map(pos)],{padding:[32,40],maxZoom:16})
 spots.forEach(s=>dot(picker,s,'new','+',s.name,()=>edit(s,true)))
}


function options(){
 if(!manager)return sheet('الإعدادات',stack((admin()?btn('mode','لوحة المدير'):'')+btn('lines','خطوط السير')+(tab==='home'?btn('fuelEstimate','تقدير البنزين'):'')+(!demo?btn('fuel','سجل البنزين')+btn('reviews','طلباتي')+ (tab==='home'?btn('improve','تحسين الترتيب'):'')+btn('sync','المزامنة'):'')+(installed?btn('install','تثبيت التطبيق'):'')+btn(demo?'init':'wipe','تسجيل الخروج','','danger')))
 sheet('إعدادات مَسار',`<div class="stack">${admin()?btn('mode',manager?'وضع المندوب':'لوحة المدير','UserRound','flat'):''}
 ${demo?btn('init','دخول الفريق','Users','primary'):btn('sync','المزامنة ومراجعة السجلات','RefreshCw')}
 ${installed?btn('install','تثبيت على الموبايل','Download','primary'):txt('للتثبيت افتح الرابط في Chrome واختر «إضافة إلى الشاشة الرئيسية» من القائمة.')}
 <div class="note">${swReady?'ملفات التطبيق جاهزة للعمل دون اتصال':'افتح التطبيق أونلاين أول مرة لتحميل الملفات.'}<br>العمل دون اتصال يشمل البيانات المحفوظة والزيارات. الطرق والبحث الخارجي وواتساب والتحديثات الحية تتطلب إنترنت.</div>
 ${txt('استخدم جهازًا شخصيًا. بيتم حفظ بياناتك على المتصفح للدخول بدون اتصال.')}${!demo?btn('wipe','تسجيل الخروج','Trash2','danger'):''}</div>`)
}
function syncInfo(){
 if(demo)return sheet('وضع التجربة',`<div class="stack">${txt('البيانات افتراضية ومؤقتة، ولن تنتقل لفريقك.')}${btn('init','دخول الفريق','Plus','primary')}</div>`)
 sheet('المزامنة',`<div class="stack"><div class="note">${queue.filter(b=>b.by===db.id).length} تغيير في الانتظار. المزامنة تلقائية عند رجوع الاتصال والتطبيق مفتوح.</div>${btn('retry','مزامنة الآن','RefreshCw','primary')}
 ${faults.map(({b,error},i)=>b.by===db.id?`<div class="box"><b>${esc(b.name||shop(b.shop)?.name||b.result||'سجل')}</b>${txt(error)}${txt([b.address,b.phone,b.note,b.result].filter(Boolean).join(' · '))}<div class="actions">${btn('again:'+i,'أعد المحاولة','RefreshCw','flat')}${btn('forget:'+i,'تجاهل','','danger')}</div></div>`:'').join('')}</div>`)
}
function csvRows(t){
 let rows=[],row=[],part='',quote=false;const sep=t.split('\n')[0].includes(';')?';':','
 for(let i=0;i<t.length;i++){
 let c=t[i];if(c==='"'){if(quote&&t[i+1]==='"'){i++;part+='"'}else quote=!quote}
 else if(!quote&&(c===sep||c==='\n')){row.push(part.trim());part='';if(c==='\n'){rows.push(row);row=[]}}
 else if(c!=='\r')part+=c
 }
 row.push(part.trim());rows.push(row);return rows.filter(r=>r.some(Boolean))
}
let batch=[]
async function csv(file){
 if(!file)return
 if(file.size>1000000)return toast('الملف أكبر من ١ ميجا')
 let rows
 try{rows=csvRows(await file.text()).slice(1)}catch{return toast('لم نتمكن من قراءة الملف. جرّب CSV من Downloads أو المتصفح')}
 if(rows.length>150)return toast('استورد ١٥٠ محل في المرة الواحدة')
 batch=[];let bad=[],pending=0
 const report=$('#batchReport'),assignee=$('#batchAgent').value
 for(let i=0;i<rows.length;i++){
  let [name,number,area,address,lat,lng,kind,place]=rows[i]
  const blank=!String(lat||'').trim()&&!String(lng||'').trim()
  let s={name,phone:phone(number),area,address,lat:blank?0:+digits(lat),lng:blank?0:+digits(lng),kind:kind==='محتمل'?'lead':'client',op:'shop',id:uid(),agent:assignee,source:/^ChI[A-Za-z0-9_-]{12,90}$/.test(place||'')?'gplace:'+place:null,...(blank?{unlocated:true}:{})}
  if(!name||!area||(!blank&&(!String(lat||'').trim()||!String(lng||'').trim()||!hasPin(s)))||s.phone&&!/^\d{8,15}$/.test(s.phone)||duplicate(s)||duplicate(s,batch)){bad.push(i+2);continue}
  if(blank)pending++;batch.push(s)
 }
 report.innerHTML=txt(batch.length+' صالح · '+pending+' بدون موقع · '+bad.length+' ناقص أو مكرر أو إحداثيات غير صالحة '+bad.join('، '))+(pending?txt('سيظهر العميل بدون موقع في قائمة العملاء. حدّد مكانه لاحقًا من التعديل. لن يظهر في الخريطة أو خط السير حتى تحديده.'):'')+(batch.length?btn('batch','اعتماد الاستيراد','Check','primary w'):'')
}
function memberForm(){sheet('إضافة مندوب',`<form id="member" class="stack">${inp('name','اسم المندوب','',true)}${inp('mobile','رقم الموبايل','',true,'tel')}${emailInput()}${passwordInput()}${repeatPassword()}<div class="note sp">أنشئ الإيميل وكلمة المرور للمندوب، وشاركه بهما بشكل خاص. كلمة المرور لا تُعرض لاحقًا؛ يمكنك تعيينها من جديد.</div><button class="primary w">حفظ المندوب</button></form>`)}
async function submit(f){
 const data=Object.fromEntries(new FormData(f));const submit=f.querySelector('button:not([type=button])')
 if(submit)submit.disabled=true
 try{
 if(f.getAttribute('id')==='shopForm')await saveShop(data)
 if(['drive','park','fill'].includes(f.id))await fuelSubmit(f,data)
 if(f.getAttribute('id')==='finish')await finish(f)
 if(f.getAttribute('id')==='member'){
 if(data.password!==data.confirm)throw Error('كلمتا المرور غير متطابقتين');
 const m={op:'member',name:data.name,mobile:phone(data.mobile),email:data.email,password:data.password,id:uid()}
 if(demo){const {password,...safe}=m;db.team.push({...safe,active:1});close();render();toast('عضو تجريبي')}
 else{await api(m);close();await sync();render();toast('تم إنشاء حساب المندوب')}
 }
 if(f.id==='rotateMember'){
   if(data.password!==data.confirm)throw Error('كلمتا المرور غير متطابقتين');
   await api({op:'rotate',id:data.id,email:data.email,password:data.password});close();await sync();render();toast('تم حفظ كلمة المرور الجديدة');
 }
 if(f.id==='signin'||f.id==='setupOwnerForm'){
   if(f.id==='setupOwnerForm'&&data.password!==data.confirm)throw Error('كلمتا المرور غير متطابقتين');
   await api({op:f.id==='setupOwnerForm'?'setup':'login',email:data.email,password:data.password,...(f.id==='setupOwnerForm'?{code:data.code}:{})});
   rememberCredentials(data);close();authError='';demo=false;db=null;ready=false;manager=false;tab='home';await sync();
 }
 }catch(e){toast(e.message)}finally{if(submit)submit.disabled=false}
}
async function act(action,b){
 const [a,id]=action.split(':'),s=shop(id)
 if(!admin()&&['mode','team','member','rotate','toggle','track','approve','reject','lineAgent','import','batch'].includes(a))return
 if(a==='demo'&&db)return
 if(a==='weekday'){weekPick=id;render();return}
 if(a==='log')weekPick=''
 if(!manager){
 if(a==='sortHere'&&tab==='home')return sortFromHere(b)
 if(a==='daily')return dayEditor()
 if(a==='dayNear'){let p=await gpsOnce();if(activeSheet!=='daily')return;if(!p)return toast('الموقع غير متاح');geo=p;return pickRows()}
 if(a==='clearDay'){editDay.ids.clear();return pickRows()}
 if(a==='saveDay'){if(editDay.date!==cairoDay(now())||editDay.user!==db.id)return dayEditor();return commitDay(editDay.ids)}
 if(a==='dayOne'&&s&&own(s)){let ids=new Set(dailyIds());ids[ids.has(id)?'delete':'add'](id);return commitDay(ids)}
 }
 if(a.startsWith('line'))return lineAction(a,id)
 if(['home','clients','areas','team','log'].includes(a)){tab=a;close();filter='all';render();return}
 switch(a){
 case 'startPoint':startPoint();break
 case 'startHere':{const p=await gpsOnce();if(!p)return toast('اسمح بالموقع');await saveStart(p);break}
 case 'startCustomer':await saveStart(shop($('#startCustomer').value));break
 case 'startCoords':await saveStart({lat:+$('#startLat').value,lng:+$('#startLng').value});break
 case 'startReset':await saveStart(null);break
 case 'fuelEstimate':await estimateFuel();break
 case 'fuelCalc':calcFuel();break
 case 'proof':proof(db.events.find(e=>e.id===id));break
 case 'improve':b.disabled=true;try{await improve()}finally{b.disabled=false}break
 case 'places':case 'morePlaces':b.disabled=true;try{await searchGoogle(a==='morePlaces')}finally{b.disabled=false}break
 case 'external':mapSearch();break
 case 'findPin':await findPin();break
 case 'pin':setPin(pins[+id]);picker?.setZoom(18);$('#suggestions').innerHTML='';break
 case 'googlePin':{let p=picker?.getCenter()||pick;if(p)launchUrl('https://www.google.com/maps/@?api=1&map_action=map&center='+pos(p).join(',')+'&zoom='+(picker?.getZoom()||17));break}
 case 'fuel':await fuel();break
 case 'reviews':await reviews();break
 case 'remove':if(confirm(admin()?'تأكيد حذف العميل والاحتفاظ بسجل التغيير؟':'إرسال طلب حذف للمدير؟')){const r=await api({op:'remove',id,rev:s.rev});close();await sync();toast(r.pending?'أُرسل للمراجعة':'تم الحذف')}break
 case 'approve':case 'reject':if(confirm(a==='approve'?'اعتماد الطلب وتنفيذ التغيير؟':'رفض هذا الطلب؟')){await api({op:'resolve',id,accept:a==='approve'});await sync();await reviews()}break
 case 'close':close();break
 case 'demo':useDemo();break
 case 'mode':currentLine=optimized=null;if(!admin())return;if(watch!==null)stop();close();manager=!manager;tab='home';agent='';if(!demo)save('mode',manager?'manager':'rep');render();break
 case 'init':login();break
 case 'setupOwner':setupOwner();break
 case 'rotate':{const member=staff(id);if(!member||!manager)return;rotateForm(member);break}
 case 'options':options();break
 case 'install':await installed?.prompt();installed=null;close();break
 case 'retry':close();await sync();break
 case 'sync':syncInfo();break
 case 'again':case 'forget':{
 const item=faults[+id];if(a==='again'){queue.push(item.b);save('queue',queue)}else if(!confirm('تجاهل النسخة المعلقة على هذا الجهاز؟'))return
 faults.splice(+id,1);save('faults',faults);close();await sync();render(true);break}
 case 'wipe':if(queue.some(b=>b.by===db.id)||faults.some(e=>e.b.by===db.id)||session)return toast('راجع السجلات المعلقة وأنهِ أي زيارة مفتوحة أولًا')
 if(confirm('تسجيل الخروج ومسح النسخة المحلية من الجهاز؟ سجلات الفريق هتفضل على الخادم.')){stop(false);await api({op:'logout'});const otherQueue=queue.filter(b=>b.by!==db.id),otherFaults=faults.filter(e=>e.b.by!==db.id);Object.keys(localStorage).filter(k=>k.startsWith('msr.web.v1.')).forEach(k=>localStorage.removeItem(k));save('queue',otherQueue);save('faults',otherFaults);location.replace('./')}
 break
 case 'member':memberForm();break
 case 'toggle':{
 const m=staff(id);if(!confirm((m.active?'إيقاف':'تفعيل')+' حساب '+m.name+'؟'))return
 if(demo)m.active=+!m.active;else await api({op:'toggle',id,active:!m.active})
 await sync();render();break}
 case 'track':agent=id;tab='log';render();break
 case 'filter':{const text=$('#filter')?.value||'';filter=id;render(true);$('#filter').value=text;results();break}
 case 'area':{let area=decodeURIComponent(id);sheet(area,assigned().filter(s=>norm(s.area)===norm(area)).map(x=>row(x)).join(''));break}
 case 'add':edit();break
 case 'edit':edit(s);break
 case 'myPin':case 'locate':case 'nearMe':{
 let p=await gpsOnce();if(!p)return toast('شغّل الموقع واسمح للتطبيق بالوصول له')
 if(a==='myPin'){setPin(p);picker?.setZoom(18)}else if(a==='nearMe')nearby(p)
 else{if(!map)return;map.setView(pos(p),16);L.circleMarker(pos(p),{color:'#276cf0',fillOpacity:1,radius:7}).addTo(map);toast('دقة الموقع '+p.acc+' م')}
 break}
 case 'shift':shift();break
 case 'startGPS':startGPS();break
 case 'choose':selected=id;render(true);if(hasPin(s))map?.setView(pos(s),16);detail(s);break
 case 'detail':detail(s);break
 case 'visit':await visit(s);break
 case 'discardVisit':if(confirm('إلغاء الزيارة المفتوحة بدون تسجيل نتيجة؟')){session=null;if(!demo)save('visit.'+db.id,null);close();render()}break
 case 'checkin':await checkin(s,b);break
 case 'wa':wa(s);break
 case 'openWA':waEvent(s,'open');break
 case 'sent':waEvent(s,'sent');break
 case 'near':nearby();break
 case 'around':nearby(s);break
 case 'spot':edit(spots[+id],true);break
 case 'discover':await discover(b);break
 case 'plan':if(!hasPin(s))return toast('حدد موقع العميل أولًا');plan=plan.includes(id)?plan.filter(k=>k!==id):[...plan,id];if(!demo)save('plan.'+db.id+date(now()),plan);close();tab='home';selected=id;render();break
 case 'path':{
 let list=route().filter(s=>!seen(s)).slice(0,4);if(!list.length)return toast('مفيش زيارات متبقية')
 const dest=list.pop();window.open('https://www.google.com/maps/dir/?api=1&travelmode=driving&destination='+pos(dest).join(',')+(list.length?'&waypoints='+encodeURIComponent(list.map(s=>pos(s).join(',')).join('|')):''),'_blank','noopener');break}
 case 'import':sheet('استيراد العملاء',`<div class="stack"><p>ملف CSV بترميز UTF-8. الصف الأول للعناوين، ثم الأعمدة بالترتيب ده.</p><div class="note">الاسم، الهاتف، المنطقة، العنوان، خط العرض، خط الطول، الحالة (فعلي أو محتمل). اترك الإحداثيات فارغة إذا لم تعرف الموقع؛ سيظهر العميل بقائمة بدون موقع ولا يدخل خط السير حتى تحديده.</div><a class="flat" download="masar.csv" href="data:text/csv;charset=utf-8,${encodeURIComponent('\uFEFFالاسم,الهاتف,المنطقة,العنوان,خط العرض,خط الطول,الحالة\r\n')}">تحميل نموذج فارغ</a><label>المندوب<select id="batchAgent">${db.team.filter(t=>t.active).map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join('')}</select></label><input id="csv" type="file" accept=".csv,text/csv"><div id="batchReport"></div></div>`);break
 case 'batch':for(const shop of batch){if($('#batchReport input[value="'+shop.id+'"]:not(:checked)'))continue;shop.agent=$('#batchAgent').value;if(!enqueue(shop))break}batch=[];agent=$('#batchAgent').value;filter='all';tab='clients';close();render();toast('تم تسجيل المحلات على الجهاز');break
 }
}
root.addEventListener('submit',e=>{e.preventDefault();submit(e.target)})
root.addEventListener('click',e=>{if(e.target===$('#veil'))return close();const b=e.target.closest('[data-do]');if(b)act(b.dataset.do,b).catch(e=>toast(e.message||'تعذّر إتمام الإجراء'))})
root.addEventListener('input',e=>{if(e.target.id==='filter')results()})
root.addEventListener('change',e=>{if(e.target.id==='rememberLogin'){if(!e.target.checked)rememberEmail('');return}if(e.target.id==='logDay'){logDay=e.target.value;render();return}if(e.target.name==='agent'&&$('#shopLine')){$('#shopLine').innerHTML='<option value="">بدون خط</option>'+visibleLines(e.target.value).map(g=>'<option value="'+esc(g.key)+'">'+esc(g.name)+'</option>').join('')}if(e.target.id==='lineTarget')$('#newLabel').hidden=e.target.value!=='new';if(e.target.id==='areaSelect'){currentLine=optimized=null;agent=e.target.value;selected='';render()}if(e.target.id==='range'){range=+e.target.value;nearby(center)}if(e.target.id==='csv')csv(e.target.files[0])})
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installed=e})
window.addEventListener('online',()=>sync())
window.addEventListener('offline',()=>{online=false;if(db&&!activeSheet)render(true)})
document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()})
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()})
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>swReady=true).catch(()=>{})
setInterval(()=>{if(!document.hidden&&!demo&&!authError&&navigator.onLine)sync()},120000)
if(db&&sessionStorage.getItem('masar.web.user')!==db.id)db=null;
if(db&&sessionStorage.getItem('masar.web.session')&&!navigator.onLine){manager=admin()&&load('mode','manager')==='manager';session=load('visit.'+db.id,null);plan=load('plan.'+db.id+date(now()),[]);ready=true;render()}
if(sessionStorage.getItem('masar.web.session'))sync();else login()

})();
