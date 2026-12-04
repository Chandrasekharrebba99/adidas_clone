import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import TuneIcon from '@mui/icons-material/Tune';
import CloseIcon from '@mui/icons-material/Close';

const FilterDrawer = ({ categories, category, setCategory, sortOrder, setSortOrder }) => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button type="button" className="filter-btn" onClick={() => setOpen(true)}>
        FILTER&nbsp; &amp;&nbsp; SORT &nbsp; <TuneIcon aria-hidden="true" />
      </button>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 350, maxWidth: '100vw' }}>
          <div className="cross-icon-cont">
            <h3>Filter &amp; Sort</h3>
            <button type="button" className="cross-btn" aria-label="Close filter and sort" onClick={() => setOpen(false)}>
              <CloseIcon aria-hidden="true" />
            </button>
          </div>

          <Box sx={{ display: 'grid', gap: 2, px: 2.5, pb: 2.5 }}>
            <label>
              Category{' '}
              <select value={category} onChange={(event) => setCategory(event.target.value)}>
                <option value="">All categories</option>
                {categories.map((name) => <option key={name} value={name}>{name}</option>)}
              </select>
            </label>
            <label>
              Sort by{' '}
              <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
                <option value="">Default order</option>
                <option value="ascending">Price: low to high</option>
                <option value="descending">Price: high to low</option>
              </select>
            </label>
          </Box>
        </Box>
      </Drawer>
    </div>
  );
};

export default FilterDrawer;
