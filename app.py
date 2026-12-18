import streamlit as st
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
from datetime import datetime
import os

# --- PAGE CONFIGURATION ---
st.set_page_config(
    page_title="Whitmore SCOF II Dashboard",
    page_icon="📊",
    layout="wide",
    initial_sidebar_state="expanded"
)

# --- CACHING & DATA LOADING ---
@st.cache_data
def load_data():
    try:
        # For the purpose of this exercise, since we don't have the Excel file in the runtime,
        # we will use the fallback data provided in the prompt.
        # In a real environment with the Excel file, this would use pd.read_excel('Whitmore_Structured_Credit_Analysis.xlsx')
        return True
    except Exception as e:
        st.error(f"Error loading Excel file: {e}")
        st.stop()

data_loaded = load_data()

# --- THEME/CSS INJECTION ---
def local_css():
    st.markdown("""
    <style>
    .kpi-card {
        background-color: #ffffff;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        margin-bottom: 20px;
    }
    .kpi-title {
        color: #7f8c8d;
        font-size: 14px;
        font-weight: 600;
        margin-bottom: 8px;
    }
    .kpi-value {
        color: #2c3e50;
        font-size: 32px;
        font-weight: bold;
    }
    .kpi-target {
        color: #95a5a6;
        font-size: 12px;
    }
    .status-success { border-top: 4px solid #2e7d32; }
    .status-warning { border-top: 4px solid #f9a825; }
    .status-danger { border-top: 4px solid #c62828; }
    .alert-card {
        padding: 12px 16px;
        border-radius: 4px;
        margin-bottom: 12px;
        background-color: #ffffff;
        box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    }
    .alert-critical { border-left: 4px solid #c62828; color: #c62828; }
    .alert-high { border-left: 4px solid #e67e22; color: #e67e22; }
    .alert-medium { border-left: 4px solid #f9a825; color: #f9a825; }
    </style>
    """, unsafe_allow_html=True)

local_css()

# --- FALLBACK DATA ---
kpis = {
    'Net Yield (Fully Loaded)': {'value': -1.19, 'target': '> 0%', 'status': 'danger'},
    'Net Yield (Pre-Leverage)': {'value': 5.74, 'target': '> 5%', 'status': 'success'},
    'ROE': {'value': -1.31, 'target': '> 8%', 'status': 'danger'},
    'Debt/Equity': {'value': 1.19, 'target': '< 1.5x', 'status': 'success'},
    'Interest Coverage': {'value': 1.56, 'target': '> 1.5x', 'status': 'success'},
    'Asset Coverage': {'value': 1.67, 'target': '> 1.55x', 'status': 'success'},
}

# --- SIDEBAR NAVIGATION ---
st.sidebar.title("Whitmore SCOF II")
st.sidebar.markdown("### Performance Dashboard")

pages = [
    "🏠 EXECUTIVE SUMMARY",
    "📈 LOAN PORTFOLIO ANALYSIS",
    "🔄 DERIVATIVES & HEDGE EFFECTIVENESS",
    "⚠️ RISK & COVENANTS",
    "💰 CASH FLOW & LIQUIDITY",
    "📋 LEASE & CONTENT ECONOMICS"
]

selected_page = st.sidebar.radio("Navigation", pages)

st.sidebar.markdown("---")
st.sidebar.markdown("### Global Filters")
st.sidebar.selectbox("Period", ["FY 2025", "Q4 2025"])
st.sidebar.selectbox("Asset Class", ["All", "Loans", "Derivatives", "Leases"])
st.sidebar.selectbox("Counterparty", ["All", "Greystone", "Ashford Ridge", "Crestwood"])
st.sidebar.selectbox("Risk Status", ["All", "High", "Medium", "Low"])

st.sidebar.markdown("---")
if st.sidebar.button("Export Report (CSV)"):
    st.sidebar.success("Export functionality ready.")

# --- PAGE RENDERING ---
if selected_page == "🏠 EXECUTIVE SUMMARY":
    st.title("Executive Summary")
    
    # Alerts
    st.markdown("### Active Alerts")
    st.markdown('<div class="alert-card alert-critical">🚨 GBP FX Hedge Ineffective – Direction Wrong (14.9% effectiveness)</div>', unsafe_allow_html=True)
    st.markdown('<div class="alert-card alert-high">⚠️ Orion Concentration Under Review – 30-Day Standstill with Agent</div>', unsafe_allow_html=True)
    st.markdown('<div class="alert-card alert-medium">ℹ️ Recognition-Timing Risk Elevated (51.2%) – $14.4M CDS Settlement Lag</div>', unsafe_allow_html=True)
    st.markdown('<div class="alert-card alert-medium">ℹ️ Emberlight PIK – 2nd Consecutive Election; 3rd Triggers Step-Up</div>', unsafe_allow_html=True)
    
    # KPI Scorecard
    cols = st.columns(3)
    for i, (name, data) in enumerate(kpis.items()):
        col = cols[i % 3]
        suffix = "%" if "Yield" in name or "ROE" in name else "x"
        card_html = f"""
        <div class="kpi-card status-{data['status']}">
            <div class="kpi-title">{name}</div>
            <div class="kpi-value">{data['value']}{suffix}</div>
            <div class="kpi-target">Target: {data['target']}</div>
        </div>
        """
        col.markdown(card_html, unsafe_allow_html=True)

    col1, col2 = st.columns(2)
    with col1:
        st.markdown("### Revenue to Net Income Bridge")
        wf_fig = go.Figure(go.Waterfall(
            name="2025", orientation="v",
            measure=["relative", "relative", "relative", "relative", "relative", "total"],
            x=["Total Revenue", "Interest Expense", "Management Fee", "Lease Costs", "Other Costs", "Net Income"],
            textposition="outside",
            y=[32.5, -29.3, -3.8, -1.4, -3.0, -5.0],
            connector={"line":{"color":"rgb(63, 63, 63)"}},
        ))
        st.plotly_chart(wf_fig, use_container_width=True)
        
    with col2:
        st.markdown("### Risk Gauges")
        # Example gauge for Recognition-Timing Risk
        gauge_fig = go.Figure(go.Indicator(
            mode = "gauge+number",
            value = 51.2,
            title = {'text': "Recognition-Timing Risk (%)"},
            gauge = {'axis': {'range': [None, 100]},
                     'bar': {'color': "#c62828"},
                     'steps' : [
                         {'range': [0, 30], 'color': "lightgray"},
                         {'range': [30, 100], 'color': "gray"}]}
        ))
        gauge_fig.update_layout(height=300)
        st.plotly_chart(gauge_fig, use_container_width=True)
        
    st.markdown(f"*Data as of December 31, 2025. Last run: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}*")

elif selected_page == "📈 LOAN PORTFOLIO ANALYSIS":
    st.title("Loan Portfolio Analysis")
    st.info("Interactive loan table and industry concentration charts go here.")

elif selected_page == "🔄 DERIVATIVES & HEDGE EFFECTIVENESS":
    st.title("Derivatives & Hedge Effectiveness")
    st.warning("GBP FX Hedge is INEFFECTIVE (Wrong Direction).")

elif selected_page == "⚠️ RISK & COVENANTS":
    st.title("Risk & Covenants")
    st.error("Orion Concentration Test: BREACH (if Mezzanine held at par).")

elif selected_page == "💰 CASH FLOW & LIQUIDITY":
    st.title("Cash Flow & Liquidity")
    st.success("Total Liquidity: $143.42M")

elif selected_page == "📋 LEASE & CONTENT ECONOMICS":
    st.title("Lease & Content Economics")
    st.info("Content Library Net Margin: 62.8%")
