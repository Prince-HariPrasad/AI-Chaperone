import pandas as pd
from .base import initialize_data

colors = {
  "Anger": "#FF0000", 
  "Disgust": "#964B00", 
  "Fear": "#FFFF00", 
  "Happiness": "#00FF00", 
  "Pleasant surprise": "#00FFFF", 
  "Sadness": "#0000FF", 
  "Neutral": "#808080" 
}

def pie_chart_data(data: pd.DataFrame):
    ## First, extract Pie chart data
    freq = data["emotion"].value_counts()
    percentage = freq * 100 / sum(freq)
    labels = freq.index

    ## Construct JS-supported Data
    pie_data = []
    for em in labels:
        row = {
            "name":em,
            "frequency": freq[em],
            "color": colors[em],
            "legendFontColor": "#7F7F7F",
            "legendFontSize": 15
            }
        pie_data.append(row)
    
    return pie_data

def construct_visual_data(mh_data):
    mh_df = initialize_data(mh_data)
    data = {}
    data["pie_chart"] = pie_chart_data(mh_df)
    return data
