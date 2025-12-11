 /* ---------------------------
   HISTOGRAM (Age Distribution)
---------------------------- */
const ages = [25, 30, 40, 45, 28, 33, 50, 22, 60, 29, 37];

const histogramData = [{
    x: ages,
    type: "histogram",
    marker: { color: "#2b6cb0" }
}];

const histogramLayout = {
    title: "Age Distribution",
    xaxis: { title: "Age" },
    yaxis: { title: "Count" }
};

Plotly.newPlot("ageChart", histogramData, histogramLayout);


/* ---------------------------
   BOX PLOT (Blood Pressure)
---------------------------- */
const maleBP = [120, 130, 140, 128, 150];
const femaleBP = [110, 118, 125, 130, 138];

const boxData = [
    {
        y: maleBP,
        type: "box",
        name: "Male",
        marker: { color: "#1f77b4" }
    },
    {
        y: femaleBP,
        type: "box",
        name: "Female",
        marker: { color: "#ff7f0e" }
    }
];

const boxLayout = {
    title: "Blood Pressure by Sex"
};

Plotly.newPlot("bpChart", boxData, boxLayout);


/* ---------------------------
   BAR CHART (Outcome by Sex)
---------------------------- */
const maleYes = [25, 30];
const femaleYes = [35, 40];
const maleNo = [15, 10];
const femaleNo = [20, 18];

const barData = [
    {
        x: ["Male", "Female"],
        y: maleYes,
        type: "bar",
        name: "Yes (1)",
        marker: { color: "#2ca02c" }
    },
    {
        x: ["Male", "Female"],
        y: maleNo,
        type: "bar",
        name: "No (0)",
        marker: { color: "#d62728" }
    }
];

const barLayout = {
    title: "Outcome by Sex",
    barmode: "group",
    yaxis: { title: "Count" }
};

Plotly.newPlot("outcomeChart", barData, barLayout);


/* ---------------------------------------------
   PYTHON CODE YOU ASKED TO ADD (AS COMMENTS)
---------------------------------------------- */
/*

import plotly.graph_objects as go 

fig_age = go.Figure(data=[
    go.Histogram(
        x=ages,
        marker_color="#2b6cb0"
    )
])
fig_age.update_layout(
    title_text="Age Distribution",
    xaxis_title_text="Age",
    yaxis_title_text="Count"
)
fig_age.show()

import plotly.graph_objects as go 
fig_bp = go.Figure(data=[
    go.Box(
        y=maleBP,
        name="Male",
        marker_color="#1f77b4"
    ),
    go.Box(
        y=femaleBP,
        name="Female",
        marker_color="#ff7f0e"
    )
])
fig_bp.update_layout(
    title_text="Blood Pressure by Sex"
)
fig_bp.show()

import plotly.graph_objects as go 

maleYes = [25, 30]  
femaleYes = [35, 40] 
maleNo = [15, 10]   
femaleNo = [20, 18]  

fig = go.Figure(data=[
    go.Bar(
        x=["Male", "Female"],
        y=maleYes,
        name="Yes (1)",
        marker_color="#2ca02c"
    ),
    go.Bar(
        x=["Male", "Female"],
        y=maleNo,
        name="No (0)",
        marker_color="#d62728"
    )
])

fig.update_layout(
    barmode="group",
    title_text="Outcome by Sex",
    yaxis_title_text="Count"
)

fig.show()

*/


