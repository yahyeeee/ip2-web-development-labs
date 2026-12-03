$('#status').on('change', function () {
  const selected = $(this).val();
  let count = 0;
  $('#proposals li').each(function () {
    const matches = selected === 'all' || $(this).data('status') === selected;
    $(this).toggle(matches);
    if (matches) count++;
  });
  $('#total').text(count + ' shown');
});
