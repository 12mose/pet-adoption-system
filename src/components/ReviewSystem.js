import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Rating,
  Paper,
  Divider,
} from '@mui/material';
import { Star as StarIcon } from '@mui/icons-material';

const ReviewSystem = ({ petId }) => {
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (petId) {
      fetchReviews();
    }
  }, [petId]);

  const fetchReviews = async () => {
    try {
      const response = await fetch(`/api/reviews.php?pet_id=${petId}`);
      const data = await response.json();
      setReviews(data);
    } catch (error) {
      console.error('Failed to fetch reviews:', error);
    }
  };

  const submitReview = async () => {
    if (rating === 0) {
      alert('Please select a rating');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/reviews.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pet_id: petId,
          rating: rating,
          comment: comment
        }),
      });

      const result = await response.json();
      
      if (result.success) {
        setRating(0);
        setComment('');
        fetchReviews();
        alert('Review submitted successfully!');
      } else {
        alert(result.message || 'Failed to submit review');
      }
    } catch (error) {
      alert('Failed to submit review');
    } finally {
      setLoading(false);
    }
  };

  const averageRating = reviews.length > 0 
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length 
    : 0;

  return React.createElement(
    Box,
    null,
    [
      React.createElement(
        Box,
        {
          key: 'header',
          sx: { display: 'flex', alignItems: 'center', gap: 2, mb: 3 }
        },
        [
          React.createElement(
            Box,
            { key: 'average-rating' },
            [
              React.createElement(
                Typography,
                {
                  key: 'rating-number',
                  variant: "h4"
                },
                averageRating.toFixed(1)
              ),
              React.createElement(
                Rating,
                {
                  key: 'rating-stars',
                  value: averageRating,
                  readOnly: true,
                  precision: 0.1
                }
              ),
              React.createElement(
                Typography,
                {
                  key: 'review-count',
                  variant: "body2",
                  color: "text.secondary"
                },
                `${reviews.length} reviews`
              )
            ]
          )
        ]
      ),
      React.createElement(
        Box,
        {
          key: 'review-form',
          sx: { mb: 3 }
        },
        [
          React.createElement(
            Typography,
            {
              key: 'form-title',
              variant: "h6",
              gutterBottom: true
            },
            'Write a Review'
          ),
          React.createElement(
            Box,
            {
              key: 'rating-input',
              sx: { mb: 2 }
            },
            React.createElement(Rating, {
              value: rating,
              onChange: (event, newValue) => setRating(newValue),
              size: "large"
            })
          ),
          React.createElement(
            TextField,
            {
              key: 'comment-input',
              fullWidth: true,
              multiline: true,
              rows: 3,
              placeholder: "Share your experience with this pet...",
              value: comment,
              onChange: (e) => setComment(e.target.value),
              sx: { mb: 2 }
            }
          ),
          React.createElement(
            Button,
            {
              key: 'submit-button',
              variant: "contained",
              onClick: submitReview,
              disabled: loading
            },
            loading ? 'Submitting...' : 'Submit Review'
          )
        ]
      ),
      React.createElement(Divider, { key: 'divider' }),
      React.createElement(
        Box,
        {
          key: 'reviews-list',
          sx: { mt: 3 }
        },
        [
          React.createElement(
            Typography,
            {
              key: 'reviews-title',
              variant: "h6",
              gutterBottom: true
            },
            'User Reviews'
          ),
          reviews.length === 0 ? React.createElement(
            Typography,
            {
              key: 'no-reviews',
              color: "text.secondary"
            },
            'No reviews yet. Be the first to review!'
          ) : reviews.map((review) =>
            React.createElement(
              Paper,
              {
                key: review.review_id,
                sx: { p: 2, mb: 2 }
              },
              [
                React.createElement(
                  Box,
                  {
                    key: 'review-header',
                    sx: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }
                  },
                  [
                    React.createElement(
                      Box,
                      { key: 'user-rating' },
                      [
                        React.createElement(
                          Typography,
                          {
                            key: 'user-name',
                            variant: "subtitle2",
                            fontWeight: "bold"
                          },
                          review.user_name
                        ),
                        React.createElement(
                          Rating,
                          {
                            key: 'rating',
                            value: review.rating,
                            readOnly: true,
                            size: "small"
                          }
                        )
                      ]
                    ),
                    React.createElement(
                      Typography,
                      {
                        key: 'date',
                        variant: "caption",
                        color: "text.secondary"
                      },
                      new Date(review.created_at).toLocaleDateString()
                    )
                  ]
                ),
                review.comment && React.createElement(
                  Typography,
                  {
                    key: 'comment',
                    variant: "body2"
                  },
                  review.comment
                )
              ]
            )
          )
        ]
      )
    ]
  );
};

export default ReviewSystem;