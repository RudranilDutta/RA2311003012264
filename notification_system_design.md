# Stage 1

## Approach
Notifications are sorted based on priority and timestamp.

## Priority Logic
Placement > Result > Event

## Optimization
Used sorting (O(n log n)).
Can be improved using Min Heap for large datasets.

## API Handling
Used backend service to fetch and process notifications.

## Future Improvements
- Real-time updates
- WebSockets
- Caching