import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const dialogPaperProps = {
  sx: {
    background: (theme) =>
      theme.palette.mode === 'dark'
        ? 'linear-gradient(45deg, #132F4C 30%, #173d5d 90%)'
        : 'linear-gradient(45deg, #ffffff 30%, #f5f8fc 90%)',
    border: '1px solid rgba(76, 170, 255, 0.3)',
    boxShadow: '0 0 15px rgba(76, 170, 255, 0.2)',
    borderRadius: 3,
  },
};

const StyledDialog = ({
  open,
  onClose,
  title,
  children,
  actions,
  maxWidth = 'sm',
  fullWidth = true,
  showCloseButton = true,
}) => (
  <Dialog
    open={open}
    onClose={onClose}
    maxWidth={maxWidth}
    fullWidth={fullWidth}
    PaperProps={dialogPaperProps}
  >
    {title && (
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', pr: showCloseButton ? 6 : 2 }}>
        {title}
        {showCloseButton && onClose && (
          <IconButton
            aria-label="Close"
            onClick={onClose}
            sx={{ position: 'absolute', right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
        )}
      </DialogTitle>
    )}
    <DialogContent>{children}</DialogContent>
    {actions && <DialogActions sx={{ px: 3, pb: 2 }}>{actions}</DialogActions>}
  </Dialog>
);

export default StyledDialog;
