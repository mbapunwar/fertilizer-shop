import sys
import os

def create_deck():
    try:
        from pptx import Presentation
        from pptx.util import Inches, Pt
        from pptx.dml.color import RGBColor
        from pptx.enum.text import PP_ALIGN
        from pptx.enum.shapes import MSO_SHAPE
    except ImportError:
        print("python-pptx is not installed. Please run: pip install python-pptx")
        sys.exit(1)

    prs = Presentation()
    
    # Set 16:9 widescreen layout
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)

    # Color Palette Definitions
    DARK_GREEN = RGBColor(6, 95, 70)       # #065f46
    VIBRANT_GREEN = RGBColor(16, 185, 129) # #10b981
    ACCENT_GOLD = RGBColor(245, 158, 11)   # #f59e0b
    DARK_GRAY = RGBColor(17, 24, 39)       # #111827
    LIGHT_GRAY = RGBColor(107, 114, 128)   # #6b7280
    BG_LIGHT = RGBColor(249, 250, 251)     # #f9fafb
    WHITE = RGBColor(255, 255, 255)        # #ffffff
    BORDER_COLOR = RGBColor(229, 231, 235) # #e5e7eb
    ALERT_RED = RGBColor(239, 68, 68)      # #ef4444
    ALERT_BG_RED = RGBColor(254, 242, 242) # #fef2f2

    blank_layout = prs.slide_layouts[6]

    # Helper function to create background shape
    def add_background(slide, color):
        bg = slide.shapes.add_shape(
            MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), prs.slide_width, prs.slide_height
        )
        bg.fill.solid()
        bg.fill.fore_color.rgb = color
        bg.line.fill.background() # No border
        return bg

    # Helper function to add a header to light slides
    def add_slide_header(slide, title_text):
        # Header bar
        header_box = slide.shapes.add_textbox(Inches(0.8), Inches(0.4), Inches(11.733), Inches(0.8))
        tf = header_box.text_frame
        tf.word_wrap = True
        tf.margin_left = Inches(0)
        tf.margin_top = Inches(0)
        
        p = tf.paragraphs[0]
        p.text = title_text.upper()
        p.font.name = "Arial"
        p.font.size = Pt(24)
        p.font.bold = True
        p.font.color.rgb = DARK_GREEN
        
        # Subtle horizontal divider line
        line = slide.shapes.add_shape(
            MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(1.15), Inches(11.733), Inches(0.02)
        )
        line.fill.solid()
        line.fill.fore_color.rgb = VIBRANT_GREEN
        line.line.fill.background()

    # Helper to add standard rounded card
    def add_card(slide, left, top, width, height, bg_color=WHITE, border_color=BORDER_COLOR, border_width=1.0):
        card = slide.shapes.add_shape(
            MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height
        )
        card.fill.solid()
        card.fill.fore_color.rgb = bg_color
        if border_color:
            card.line.color.rgb = border_color
            card.line.width = Pt(border_width)
        else:
            card.line.fill.background()
        return card

    # Helper to write structured content inside a card/box
    def add_card_text(slide, left, top, width, height, title, items, title_color=DARK_GREEN, text_color=DARK_GRAY, font_size=13):
        tb = slide.shapes.add_textbox(left, top, width, height)
        tf = tb.text_frame
        tf.word_wrap = True
        tf.margin_left = Inches(0.1)
        tf.margin_top = Inches(0.1)
        
        p_title = tf.paragraphs[0]
        p_title.text = title
        p_title.font.name = "Arial"
        p_title.font.size = Pt(font_size + 4)
        p_title.font.bold = True
        p_title.font.color.rgb = title_color
        p_title.space_after = Pt(12)
        
        for item in items:
            p = tf.add_paragraph()
            p.text = item
            p.font.name = "Arial"
            if item.startswith("•") or item.startswith("-"):
                p.font.size = Pt(font_size)
                p.font.bold = False
                p.font.color.rgb = text_color
                p.space_after = Pt(6)
                p.level = 0
            elif item.startswith("  "):
                p.font.size = Pt(font_size - 1)
                p.font.bold = False
                p.font.color.rgb = LIGHT_GRAY
                p.space_after = Pt(4)
                p.level = 1
            else:
                p.font.size = Pt(font_size + 2)
                p.font.bold = True
                p.font.color.rgb = DARK_GRAY
                p.space_after = Pt(4)
        return tb

    # ----------------------------------------------------
    # SLIDE 1: Title Slide (Dark Green Background)
    # ----------------------------------------------------
    slide1 = prs.slides.add_slide(blank_layout)
    add_background(slide1, DARK_GREEN)

    # Accent decorative bar
    accent = slide1.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(1.5), Inches(0.15), Inches(4.5))
    accent.fill.solid()
    accent.fill.fore_color.rgb = ACCENT_GOLD
    accent.line.fill.background()

    title_box = slide1.shapes.add_textbox(Inches(1.2), Inches(1.4), Inches(11.0), Inches(2.2))
    tf1 = title_box.text_frame
    tf1.word_wrap = True
    p1 = tf1.paragraphs[0]
    p1.text = "Krushi Inventory"
    p1.font.name = "Arial"
    p1.font.size = Pt(54)
    p1.font.bold = True
    p1.font.color.rgb = WHITE
    p1.space_after = Pt(4)

    p2 = tf1.add_paragraph()
    p2.text = "Inventory Management System for Shivam Krushi Seva Kendra"
    p2.font.name = "Arial"
    p2.font.size = Pt(22)
    p2.font.color.rgb = ACCENT_GOLD
    p2.space_after = Pt(25)

    info_box = slide1.shapes.add_textbox(Inches(1.2), Inches(4.0), Inches(11.0), Inches(3.0))
    tf_info = info_box.text_frame
    tf_info.word_wrap = True
    
    details = [
        ("Submitted By:", "Manmath Vitthalrao Bapunwar"),
        ("Course:", "Master of Computer Application (MCA)"),
        ("Guided By:", "Dr. Madhavi Shamkuwar"),
        ("Institute:", "Zeal Institute of Business Administration, Computer Application & Research, Pune"),
        ("Academic Year:", "2025–26")
    ]
    for idx, (label, val) in enumerate(details):
        p = tf_info.paragraphs[0] if idx == 0 else tf_info.add_paragraph()
        p.text = f"{label} "
        p.font.name = "Arial"
        p.font.size = Pt(13)
        p.font.bold = True
        p.font.color.rgb = VIBRANT_GREEN
        
        run = p.add_run()
        run.text = val
        run.font.name = "Arial"
        run.font.size = Pt(13)
        run.font.bold = False
        run.font.color.rgb = WHITE
        p.space_after = Pt(6)

    # ----------------------------------------------------
    # SLIDE 2: Introduction
    # ----------------------------------------------------
    slide2 = prs.slides.add_slide(blank_layout)
    add_background(slide2, BG_LIGHT)
    add_slide_header(slide2, "Introduction")

    add_card(slide2, Inches(0.8), Inches(1.8), Inches(11.733), Inches(4.8))
    add_card_text(slide2, Inches(1.0), Inches(2.0), Inches(11.333), Inches(4.4),
                  "Introduction", [
                      "• Krushi Inventory is a web-based inventory and sales management system.",
                      "• Developed for fertilizer and agricultural product shops.",
                      "• Built using MERN Stack Technology.",
                      "• Helps manage:",
                      "  - Products",
                      "  - Inventory",
                      "  - Orders",
                      "  - Customers",
                      "  - Sales Reports",
                      "• Provides secure and user-friendly digital platform."
                  ], font_size=14)

    # ----------------------------------------------------
    # SLIDE 3: Problem Statement
    # ----------------------------------------------------
    slide3 = prs.slides.add_slide(blank_layout)
    add_background(slide3, BG_LIGHT)
    add_slide_header(slide3, "Problem Statement")

    add_card(slide3, Inches(0.8), Inches(1.8), Inches(5.6), Inches(4.8), bg_color=ALERT_BG_RED, border_color=ALERT_RED, border_width=1.5)
    add_card_text(slide3, Inches(1.0), Inches(2.0), Inches(5.2), Inches(4.4),
                  "Problem Statement", [
                      "• Traditional fertilizer shops use manual record keeping.",
                      "• Manual methods are:",
                      "  - Time-consuming",
                      "  - Error-prone",
                      "  - Difficult to maintain",
                      "• Problems faced:",
                      "  - Incorrect stock updates",
                      "  - Difficulty in report generation",
                      "  - Lack of online ordering",
                      "  - Poor inventory tracking"
                  ], title_color=ALERT_RED, font_size=13)

    add_card(slide3, Inches(6.8), Inches(1.8), Inches(5.6), Inches(4.8), bg_color=WHITE, border_color=DARK_GREEN, border_width=1.5)
    add_card_text(slide3, Inches(7.0), Inches(2.0), Inches(5.2), Inches(4.4),
                  "Solution", [
                      "• Krushi Inventory automates inventory and sales management digitally."
                  ], title_color=DARK_GREEN, font_size=14)

    # ----------------------------------------------------
    # SLIDE 4: Objectives
    # ----------------------------------------------------
    slide4 = prs.slides.add_slide(blank_layout)
    add_background(slide4, BG_LIGHT)
    add_slide_header(slide4, "Objectives of the System")

    add_card(slide4, Inches(0.8), Inches(1.8), Inches(11.733), Inches(4.8))
    add_card_text(slide4, Inches(1.0), Inches(2.0), Inches(11.333), Inches(4.4),
                  "Objectives of the System", [
                      "• Automate inventory management",
                      "• Reduce manual work and human errors",
                      "• Provide online product purchasing",
                      "• Secure authentication using JWT",
                      "• Manage products and categories efficiently",
                      "• Generate sales and inventory reports",
                      "• Improve operational efficiency"
                  ], font_size=14)

    # ----------------------------------------------------
    # SLIDE 5: Scope of the System
    # ----------------------------------------------------
    slide5 = prs.slides.add_slide(blank_layout)
    add_background(slide5, BG_LIGHT)
    add_slide_header(slide5, "Scope of the System")

    add_card(slide5, Inches(0.8), Inches(1.8), Inches(11.733), Inches(4.8))
    add_card_text(slide5, Inches(1.0), Inches(2.0), Inches(11.333), Inches(4.4),
                  "Scope", [
                      "• Product and stock management",
                      "• Customer and supplier handling",
                      "• Sales and order tracking",
                      "• Report generation",
                      "• Real-time inventory updates",
                      "• Role-based secure access",
                      "• Responsive web platform"
                  ], font_size=14)

    # ----------------------------------------------------
    # SLIDE 6: Technology Stack (Table Slide)
    # ----------------------------------------------------
    slide6 = prs.slides.add_slide(blank_layout)
    add_background(slide6, BG_LIGHT)
    add_slide_header(slide6, "Technology Stack Used")

    rows, cols = 7, 2
    left, top, width, height = Inches(1.5), Inches(1.8), Inches(10.333), Inches(4.5)
    table_shape = slide6.shapes.add_table(rows, cols, left, top, width, height)
    table = table_shape.table

    table.columns[0].width = Inches(4.0)
    table.columns[1].width = Inches(6.333)

    t_headers = ["Layer", "Technology"]
    for col_idx, text in enumerate(t_headers):
        cell = table.cell(0, col_idx)
        cell.fill.solid()
        cell.fill.fore_color.rgb = DARK_GREEN
        p = cell.text_frame.paragraphs[0]
        p.alignment = PP_ALIGN.CENTER
        p.text = text
        p.font.name = "Arial"
        p.font.size = Pt(14)
        p.font.bold = True
        p.font.color.rgb = WHITE

    tech_rows = [
        ("Frontend", "React.js + Vite"),
        ("UI Design", "Tailwind CSS"),
        ("Backend", "Node.js + Express.js"),
        ("Database", "MongoDB"),
        ("Authentication", "JWT"),
        ("Deployment", "Vercel + Render")
    ]

    for row_idx, (layer, tech) in enumerate(tech_rows, start=1):
        for col_idx, val in enumerate([layer, tech]):
            cell = table.cell(row_idx, col_idx)
            cell.fill.solid()
            cell.fill.fore_color.rgb = WHITE if row_idx % 2 == 1 else RGBColor(243, 244, 246)
            p = cell.text_frame.paragraphs[0]
            p.text = val
            p.font.name = "Arial"
            p.font.size = Pt(13)
            p.font.color.rgb = DARK_GRAY
            if col_idx == 0:
                p.alignment = PP_ALIGN.LEFT
                p.font.bold = True
                p.font.color.rgb = DARK_GREEN
            else:
                p.alignment = PP_ALIGN.LEFT

    # ----------------------------------------------------
    # SLIDE 7: System Architecture
    # ----------------------------------------------------
    slide7 = prs.slides.add_slide(blank_layout)
    add_background(slide7, BG_LIGHT)
    add_slide_header(slide7, "Three-Tier Architecture")

    add_card(slide7, Inches(0.8), Inches(1.8), Inches(7.5), Inches(4.8), bg_color=WHITE, border_color=DARK_GREEN)

    tiers = [
        ("Presentation Layer", "• React.js frontend\n• User Interface", Inches(2.0), DARK_GREEN),
        ("Application Layer", "• Node.js + Express.js\n• Business Logic & APIs", Inches(3.4), DARK_GRAY),
        ("Database Layer", "• MongoDB\n• Data Storage", Inches(4.8), VIBRANT_GREEN)
    ]

    for title, desc, top_pos, color in tiers:
        card_t = slide7.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(1.1), top_pos, Inches(6.9), Inches(1.1))
        card_t.fill.solid()
        card_t.fill.fore_color.rgb = color
        card_t.line.fill.background()
        
        tf = card_t.text_frame
        tf.word_wrap = True
        tf.margin_left = Inches(0.15)
        tf.margin_top = Inches(0.08)
        
        p = tf.paragraphs[0]
        p.text = title
        p.font.name = "Arial"
        p.font.size = Pt(13)
        p.font.bold = True
        p.font.color.rgb = WHITE
        
        p_desc = tf.add_paragraph()
        p_desc.text = desc
        p_desc.font.name = "Arial"
        p_desc.font.size = Pt(10)
        p_desc.font.color.rgb = WHITE

    add_card(slide7, Inches(8.5), Inches(1.8), Inches(4.0), Inches(4.8))
    add_card_text(slide7, Inches(8.65), Inches(2.0), Inches(3.7), Inches(4.4),
                  "Benefits", [
                      "• Scalability",
                      "• Security",
                      "• Performance",
                      "• Maintainability"
                  ], font_size=14)

    # ----------------------------------------------------
    # SLIDE 8: Modules of the System
    # ----------------------------------------------------
    slide8 = prs.slides.add_slide(blank_layout)
    add_background(slide8, BG_LIGHT)
    add_slide_header(slide8, "Modules of the System")

    add_card(slide8, Inches(0.8), Inches(1.8), Inches(5.6), Inches(4.8))
    add_card_text(slide8, Inches(1.0), Inches(2.0), Inches(5.2), Inches(4.4),
                  "Main Modules", [
                      "• Authentication Module",
                      "• Product & Inventory Module",
                      "• Order Management Module",
                      "• Report Generation Module",
                      "• Database Module"
                  ], font_size=14)

    add_card(slide8, Inches(6.8), Inches(1.8), Inches(5.6), Inches(4.8))
    add_card_text(slide8, Inches(7.0), Inches(2.0), Inches(5.2), Inches(4.4),
                  "Features", [
                      "• Secure Login",
                      "• Product Management",
                      "• Stock Monitoring",
                      "• Invoice Generation",
                      "• Sales Analytics"
                  ], font_size=14)

    # ----------------------------------------------------
    # SLIDE 9: Frontend Development
    # ----------------------------------------------------
    slide9 = prs.slides.add_slide(blank_layout)
    add_background(slide9, BG_LIGHT)
    add_slide_header(slide9, "Frontend Development")

    add_card(slide9, Inches(0.8), Inches(1.8), Inches(5.6), Inches(4.8))
    add_card_text(slide9, Inches(1.0), Inches(2.0), Inches(5.2), Inches(4.4),
                  "Frontend Technologies", [
                      "• React.js",
                      "• Tailwind CSS",
                      "• Redux Toolkit",
                      "• Axios",
                      "• Vite"
                  ], font_size=14)

    add_card(slide9, Inches(6.8), Inches(1.8), Inches(5.6), Inches(4.8))
    add_card_text(slide9, Inches(7.0), Inches(2.0), Inches(5.2), Inches(4.4),
                  "Frontend Features", [
                      "• Login & Registration",
                      "• Dashboard",
                      "• Product Management",
                      "• Order Tracking",
                      "• Responsive Design"
                  ], font_size=14)

    # ----------------------------------------------------
    # SLIDE 10: Backend Development
    # ----------------------------------------------------
    slide10 = prs.slides.add_slide(blank_layout)
    add_background(slide10, BG_LIGHT)
    add_slide_header(slide10, "Backend Development")

    add_card(slide10, Inches(0.8), Inches(1.8), Inches(5.6), Inches(4.8))
    add_card_text(slide10, Inches(1.0), Inches(2.0), Inches(5.2), Inches(4.4),
                  "Backend Technologies", [
                      "• Node.js",
                      "• Express.js",
                      "• JWT Authentication",
                      "• bcrypt",
                      "• Multer",
                      "• Cloudinary"
                  ], font_size=14)

    add_card(slide10, Inches(6.8), Inches(1.8), Inches(5.6), Inches(4.8))
    add_card_text(slide10, Inches(7.0), Inches(2.0), Inches(5.2), Inches(4.4),
                  "Backend Features", [
                      "• REST APIs",
                      "• Authentication",
                      "• Inventory Management",
                      "• Order Processing",
                      "• Report Generation"
                  ], font_size=14)

    # ----------------------------------------------------
    # SLIDE 11: Database Design
    # ----------------------------------------------------
    slide11 = prs.slides.add_slide(blank_layout)
    add_background(slide11, BG_LIGHT)
    add_slide_header(slide11, "Database Design")

    add_card(slide11, Inches(0.8), Inches(1.8), Inches(5.6), Inches(4.8))
    add_card_text(slide11, Inches(1.0), Inches(2.0), Inches(5.2), Inches(4.4),
                  "Database Collections", [
                      "• Farmers",
                      "• Products",
                      "• Categories",
                      "• Purchases",
                      "• Sales",
                      "• Stocks",
                      "• Customers"
                  ], font_size=14)

    add_card(slide11, Inches(6.8), Inches(1.8), Inches(5.6), Inches(4.8))
    add_card_text(slide11, Inches(7.0), Inches(2.0), Inches(5.2), Inches(4.4),
                  "Database Used", [
                      "• MongoDB",
                      "• Mongoose ODM"
                  ], font_size=14)

    # ----------------------------------------------------
    # SLIDE 12: Security Features
    # ----------------------------------------------------
    slide12 = prs.slides.add_slide(blank_layout)
    add_background(slide12, BG_LIGHT)
    add_slide_header(slide12, "Security Features")

    add_card(slide12, Inches(0.8), Inches(1.8), Inches(5.6), Inches(4.8))
    add_card_text(slide12, Inches(1.0), Inches(2.0), Inches(5.2), Inches(4.4),
                  "Security Implemented", [
                      "• JWT Authentication",
                      "• Password Hashing",
                      "• Protected APIs",
                      "• Role-Based Authorization",
                      "• Session Validation"
                  ], font_size=14)

    add_card(slide12, Inches(6.8), Inches(1.8), Inches(5.6), Inches(4.8))
    add_card_text(slide12, Inches(7.0), Inches(2.0), Inches(5.2), Inches(4.4),
                  "Benefits", [
                      "• Secure access",
                      "• Data protection",
                      "• Safe API communication"
                  ], font_size=14)

    # ----------------------------------------------------
    # SLIDE 13: Testing
    # ----------------------------------------------------
    slide13 = prs.slides.add_slide(blank_layout)
    add_background(slide13, BG_LIGHT)
    add_slide_header(slide13, "Testing")

    add_card(slide13, Inches(0.8), Inches(1.8), Inches(5.6), Inches(4.8))
    add_card_text(slide13, Inches(1.0), Inches(2.0), Inches(5.2), Inches(4.4),
                  "Testing Performed", [
                      "• Unit Testing",
                      "• Integration Testing",
                      "• System Testing",
                      "• Security Testing",
                      "• User Acceptance Testing"
                  ], font_size=14)

    add_card(slide13, Inches(6.8), Inches(1.8), Inches(5.6), Inches(4.8), bg_color=WHITE, border_color=DARK_GREEN, border_width=1.5)
    add_card_text(slide13, Inches(7.0), Inches(2.0), Inches(5.2), Inches(4.4),
                  "Test Result", [
                      "• All major test cases passed successfully."
                  ], title_color=DARK_GREEN, font_size=14)

    # ----------------------------------------------------
    # SLIDE 14: Results & Achievements
    # ----------------------------------------------------
    slide14 = prs.slides.add_slide(blank_layout)
    add_background(slide14, BG_LIGHT)
    add_slide_header(slide14, "Results & Achievements")

    add_card(slide14, Inches(0.8), Inches(1.8), Inches(5.6), Inches(4.8))
    add_card_text(slide14, Inches(1.0), Inches(2.0), Inches(5.2), Inches(4.4),
                  "Results Achieved", [
                      "• Efficient inventory management",
                      "• Real-time stock tracking",
                      "• Secure user authentication",
                      "• Accurate billing and reporting",
                      "• Responsive UI for all devices"
                  ], font_size=14)

    add_card(slide14, Inches(6.8), Inches(1.8), Inches(5.6), Inches(4.8))
    add_card_text(slide14, Inches(7.0), Inches(2.0), Inches(5.2), Inches(4.4),
                  "Achievements", [
                      "• Reduced manual work",
                      "• Improved business operations",
                      "• Better inventory accuracy"
                  ], font_size=14)

    # ----------------------------------------------------
    # SLIDE 15: Future Enhancements
    # ----------------------------------------------------
    slide15 = prs.slides.add_slide(blank_layout)
    add_background(slide15, BG_LIGHT)
    add_slide_header(slide15, "Future Scope")

    add_card(slide15, Inches(0.8), Inches(1.8), Inches(11.733), Inches(4.8))
    add_card_text(slide15, Inches(1.0), Inches(2.0), Inches(11.333), Inches(4.4),
                  "Future Scope", [
                      "• AI-based inventory prediction",
                      "• Barcode & QR code integration",
                      "• Mobile application development",
                      "• Online payment gateway",
                      "• Advanced analytics dashboard",
                      "• SMS & Email notifications"
                  ], font_size=14)

    # ----------------------------------------------------
    # SLIDE 16: Conclusion
    # ----------------------------------------------------
    slide16 = prs.slides.add_slide(blank_layout)
    add_background(slide16, BG_LIGHT)
    add_slide_header(slide16, "Conclusion")

    add_card(slide16, Inches(0.8), Inches(1.8), Inches(11.733), Inches(4.8))
    add_card_text(slide16, Inches(1.0), Inches(2.0), Inches(11.333), Inches(4.4),
                  "Conclusion", [
                      "• Krushi Inventory successfully automates fertilizer shop management.",
                      "• Developed using MERN Stack technologies.",
                      "• Provides secure, scalable, and user-friendly system.",
                      "• Improves inventory handling and sales operations.",
                      "• Suitable for real-world agricultural business management."
                  ], font_size=14)

    # ----------------------------------------------------
    # SLIDE 17: Thank You
    # ----------------------------------------------------
    slide17 = prs.slides.add_slide(blank_layout)
    add_background(slide17, DARK_GREEN)

    accent17 = slide17.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(1.8), Inches(0.15), Inches(3.8))
    accent17.fill.solid()
    accent17.fill.fore_color.rgb = ACCENT_GOLD
    accent17.line.fill.background()

    tf17_title = slide17.shapes.add_textbox(Inches(1.2), Inches(1.7), Inches(11.0), Inches(2.2))
    tf17_tf = tf17_title.text_frame
    tf17_tf.word_wrap = True
    
    p17_t = tf17_tf.paragraphs[0]
    p17_t.text = "THANK YOU"
    p17_t.font.name = "Arial"
    p17_t.font.size = Pt(54)
    p17_t.font.bold = True
    p17_t.font.color.rgb = WHITE
    p17_t.space_after = Pt(4)

    p17_sub = tf17_tf.add_paragraph()
    p17_sub.text = "Questions & Answers"
    p17_sub.font.name = "Arial"
    p17_sub.font.size = Pt(22)
    p17_sub.font.color.rgb = ACCENT_GOLD
    p17_sub.space_after = Pt(25)

    tf17_body = slide17.shapes.add_textbox(Inches(1.2), Inches(4.0), Inches(11.0), Inches(2.2))
    tf_body_tf = tf17_body.text_frame
    tf_body_tf.word_wrap = True
    
    bullets17 = [
        ("Name:", "Manmath Vitthalrao Bapunwar"),
        ("Viva details:", "MCA Final Year Project Viva")
    ]
    for idx, (label, val) in enumerate(bullets17):
        p = tf_body_tf.paragraphs[0] if idx == 0 else tf_body_tf.add_paragraph()
        p.text = f"{label} "
        p.font.name = "Arial"
        p.font.size = Pt(14)
        p.font.bold = True
        p.font.color.rgb = VIBRANT_GREEN
        
        run = p.add_run()
        run.text = val
        run.font.name = "Arial"
        run.font.size = Pt(14)
        run.font.bold = False
        run.font.color.rgb = WHITE
        p.space_after = Pt(8)

    # Save presentation
    filename = "today_v2.pptx"
    prs.save(filename)
    print(f"Presentation successfully created and saved as {filename}")

if __name__ == "__main__":
    create_deck()
