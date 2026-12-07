from . import statement, flow_map, bar_compare, counter, waterfall, timeline

REGISTRY = {
    "STATEMENT": statement.draw,
    "FLOW_MAP": flow_map.draw,
    "BAR_COMPARE": bar_compare.draw,
    "COUNTER": counter.draw,
    "WATERFALL": waterfall.draw,
    "TIMELINE": timeline.draw,
}
